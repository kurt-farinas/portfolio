import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import { ThemeProvider } from '../src/context/ThemeContext';
import { ModalProvider, useModal } from '../src/context/ModalContext';
import { DesktopWorkspaceProvider, useDesktopWorkspace } from '../src/context/DesktopWorkspaceContext';
import { RetroOSProvider, useRetroOS } from '../src/context/RetroOSContext';
import DesktopWorkspace from '../src/components/desktop/DesktopWorkspace';
import BootScreen from '../src/components/desktop/BootScreen';
import { createSweeperBoard } from '../src/utils/retroGames';
import { portfolioCommand, portfolioProjects, portfolioProfile } from '../src/data/portfolioFacts';
import { scoreGuess } from '../src/utils/retroGames';
import { featuredProjectIds } from '../src/data/projectData';

describe('retro portfolio rules', () => {
  it('counts duplicate letters only while matches remain', () => {
    expect(scoreGuess('ARRAY', 'REACT')).toEqual(['present','present','absent','absent','absent']);
    expect(scoreGuess('REACT', 'REACT')).toEqual(Array(5).fill('correct'));
  });
  it('uses canonical projects, ownership, education, and links', () => {
    expect(portfolioProjects.map(project => project.id)).toEqual(['verve','pmpc-pis','pmpc-workforce','pmpc-gen-mdse','better-san-jose','gym','hris']);
    expect(portfolioCommand('education').lines.join(' ')).toContain('STI College San Jose');
    expect(portfolioCommand('experience').lines.join(' ')).toContain('Denver Ballesteros');
    const all = ['education','experience','projects','whoami','skills'].flatMap(command => portfolioCommand(command).lines).join(' ');
    expect(all).not.toMatch(/CLSU|Magna Cum Laude|1\.34|Workout Tracker|https:\/\/pmpc\.ph/);
    expect(all).toContain('342'); expect(all).toContain('98/100');
    expect(portfolioProfile.roleStarted).toBe('September 16, 2026');
    expect(portfolioCommand('resume').app).toBe('resume');
  });
});

function Harness() {
  const workspace = useDesktopWorkspace(); const modal = useModal(); const retro = useRetroOS();
  return <><button onClick={() => workspace.openApplication('kurtordle')}>Launch word game</button><button onClick={() => workspace.openApplication('bughunter')}>Launch bug game</button><button onClick={() => workspace.openApplication('terminal')}>Launch terminal</button><button onClick={() => workspace.openApplication('about')}>Launch about</button><button onClick={() => modal.openResumeModal()}>Test open modal</button><button onClick={modal.closeResumeModal}>Test close modal</button><button onClick={() => retro.setContactDraft({ name:'Recruiter', email:'recruiter@example.com', message:'A test portfolio inquiry.' })}>Fill test draft</button><button onClick={retro.replayBoot}>Replay test boot</button><button onClick={modal.closeProjectModal}>Test close story</button><button onClick={() => { ['gear','contact','about','resume','projects'].forEach(retro.noteDeskOpen); modal.openProjectModal('gym'); }}>Test fifth desk thing</button>{featuredProjectIds.map(id => <button key={id} onClick={() => modal.openProjectModal(id)}>{'Test story ' + id}</button>)}<output data-testid="toasts">{modal.toasts.map(toast => toast.title + ': ' + toast.body).join('|')}</output><output data-testid="view">{workspace.view}</output><DesktopWorkspace presentation="workspace" theme="dark" /><BootScreen /></>;
}

const param=()=>({value:0,setValueAtTime:vi.fn(),exponentialRampToValueAtTime:vi.fn(),cancelScheduledValues:vi.fn()});
const makeAudioNode=()=>({gain:param(),frequency:param(),Q:param(),connect:vi.fn(),disconnect:vi.fn(),start:vi.fn(),stop:vi.fn()});

describe('retro portfolio apps', () => {
  let host, root, originalMedia, originalWidth, originalAudio, oldShow, oldClose;
  const typeGuess=async word=>{const input=host.querySelector('[aria-label="Five-letter guess"]');for(const key of [...word,'Enter']) await act(async()=>input.dispatchEvent(new KeyboardEvent('keydown',{key,bubbles:true})));};
  const canvas = new Proxy({}, { get:(target,key)=>(key in target ? target[key] : (target[key]=vi.fn())), set:(target,key,value)=>{target[key]=value;return true;} });
  const audioConstructor = vi.fn();
  beforeEach(() => {
    vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT',true);
    vi.stubGlobal('CSS',{escape:value=>value});
    Element.prototype.scrollIntoView=vi.fn();
    originalMedia=window.matchMedia; originalWidth=window.innerWidth; originalAudio=window.AudioContext;
    Object.defineProperty(window,'innerWidth',{ configurable:true,value:375 });
    window.matchMedia=query=>({matches:false,media:query,addEventListener:vi.fn(),removeEventListener:vi.fn()});
    vi.spyOn(document,'hidden','get').mockReturnValue(false);
    vi.spyOn(HTMLCanvasElement.prototype,'getContext').mockReturnValue(canvas);
    vi.stubGlobal('ResizeObserver',class { observe() {} disconnect() {} });
    oldShow=HTMLDialogElement.prototype.showModal; oldClose=HTMLDialogElement.prototype.close;
    HTMLDialogElement.prototype.showModal=function(){this.open=true;}; HTMLDialogElement.prototype.close=function(){this.open=false;};
    audioConstructor.mockClear();
    window.AudioContext=class { constructor(){audioConstructor();this.currentTime=0;this.sampleRate=8000;this.destination={};} resume(){return Promise.resolve();} close(){return Promise.resolve();} createOscillator(){return makeAudioNode();} createGain(){return makeAudioNode();} createBiquadFilter(){return makeAudioNode();} createBufferSource(){return makeAudioNode();} createBuffer(channels,length){const data=new Float32Array(length);return{getChannelData:()=>data};} };
    host=document.createElement('div'); document.body.append(host); root=createRoot(host); sessionStorage.clear();
  });
  afterEach(async()=>{
    await act(async()=>root.unmount());host.remove();
    window.matchMedia=originalMedia; Object.defineProperty(window,'innerWidth',{configurable:true,value:originalWidth});window.AudioContext=originalAudio;
    HTMLDialogElement.prototype.showModal=oldShow;HTMLDialogElement.prototype.close=oldClose;
    vi.restoreAllMocks();vi.unstubAllGlobals();sessionStorage.clear();localStorage.clear();
  });
  // Games load lazily; wait for their chunk so the first render shows them.
  const settle=async()=>act(async()=>{await import('../src/components/desktop/RetroExtraApps');await new Promise(resolve=>setTimeout(resolve,0));});
  const mount=async(path='/#terminal')=>{await act(async()=>root.render(<MemoryRouter initialEntries={[path]}><ThemeProvider><ModalProvider><DesktopWorkspaceProvider><RetroOSProvider><Harness /></RetroOSProvider></DesktopWorkspaceProvider></ModalProvider></ThemeProvider></MemoryRouter>));await settle();};
  it('the desk lamp starts on and the Start menu turns it off',async()=>{
    await mount('/#about');
    await act(async()=>host.querySelector('[aria-label="Open application list"]').click());
    const lamp=()=>[...host.querySelectorAll('button')].find(button=>button.textContent.startsWith('Desk lamp:'));
    expect(lamp().textContent).toBe('Desk lamp: On');
    await act(async()=>lamp().click());
    expect(lamp().textContent).toBe('Desk lamp: Off');
  });
  it('the wallpaper starts on the deep sea and cycles through the plain colours',async()=>{
    await mount('/#about');
    await act(async()=>host.querySelector('[aria-label="Open application list"]').click());
    const button=()=>[...host.querySelectorAll('button')].find(item=>item.textContent.startsWith('Wallpaper:'));
    const seen=[];
    for(let turn=0;turn<5;turn+=1){seen.push([button().textContent,host.querySelector('.desktop-workspace').dataset.wallpaper]);await act(async()=>button().click());}
    expect(seen).toEqual([['Wallpaper: Deep sea','0'],['Wallpaper: Teal','1'],['Wallpaper: Blue','2'],['Wallpaper: Plum','3'],['Wallpaper: Deep sea','0']]);
  });
  const bootChoice=name=>[...host.querySelector('.retro-boot').querySelectorAll('button')].find(button=>name.test(button.textContent));
  const skipBoot=async()=>act(async()=>bootChoice(/^Creative/).click());
  const click=async text=>act(async()=>{const button=[...host.querySelectorAll('button')].find(element=>element.textContent===text);expect(button,'button '+text).toBeTruthy();button.click();});

  it('bypasses boot on direct routes and starts audio only when the visitor interacts',async()=>{
    await mount('/projects');expect(host.querySelector('.retro-boot').open).toBe(false);expect(audioConstructor).not.toHaveBeenCalled();
    await click('Replay test boot');expect(host.querySelector('.retro-boot').open).toBe(true);
    expect(audioConstructor).not.toHaveBeenCalled();
    await skipBoot();expect(audioConstructor).toHaveBeenCalledTimes(1);expect(host.querySelector('.retro-boot').open).toBe(false);expect(sessionStorage.getItem('kurt-os-boot-seen')).toBe('true');
    expect(host.querySelector('.desktop-window.is-active').dataset.appId).toBe('projects');
  });
  it('asks Professional or Creative on the boot screen and waits for a click',async()=>{
    // Fake timers before mounting, so an auto-advance timer set on mount would fire here.
    vi.useFakeTimers({toFake:['setTimeout','clearTimeout','setInterval','clearInterval']});
    let boot;
    try {
      await act(async()=>root.render(<MemoryRouter initialEntries={['/']}><ThemeProvider><ModalProvider><DesktopWorkspaceProvider><RetroOSProvider><Harness /></RetroOSProvider></DesktopWorkspaceProvider></ModalProvider></ThemeProvider></MemoryRouter>));
      boot=host.querySelector('.retro-boot');expect(boot.open).toBe(true);
      await act(async()=>vi.advanceTimersByTime(10000));
    } finally { vi.useRealTimers(); }
    await settle();
    expect(boot.open).toBe(true);
    const buttons=[...boot.querySelectorAll('button')];
    expect(buttons).toHaveLength(2);
    expect(buttons[0].textContent).toMatch(/^Professional/);expect(buttons[1].textContent).toMatch(/^Creative/);
    await act(async()=>boot.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true})));expect(boot.open).toBe(true);
    await act(async()=>boot.click());expect(boot.open).toBe(true);
    await skipBoot();expect(boot.open).toBe(false);
    expect(sessionStorage.getItem('kurt-os-boot-seen')).toBe('true');
    expect(document.documentElement.dataset.mode).toBeUndefined();
  });
  it('Escape on the boot screen opens the 2D desktop',async()=>{
    await mount('/');const boot=host.querySelector('.retro-boot');expect(boot.open).toBe(true);
    await act(async()=>boot.dispatchEvent(new Event('cancel',{cancelable:true})));
    expect(boot.open).toBe(false);expect(sessionStorage.getItem('kurt-os-boot-seen')).toBe('true');
    expect(host.querySelector('[data-testid="view"]').textContent).toBe('expanded');
  });
  it('plays the POST beep when the boot finishes with sound on',async()=>{
    await mount('/');const oscillators=vi.spyOn(window.AudioContext.prototype,'createOscillator');
    await skipBoot();expect(oscillators).toHaveBeenCalled();
  });
  it('stays silent when the visitor muted sound earlier',async()=>{
    localStorage.setItem('kurt-os-sound','off');
    await mount('/');expect(host.querySelector('.retro-boot').open).toBe(true);
    await skipBoot();expect(host.querySelector('.retro-boot').open).toBe(false);expect(audioConstructor).not.toHaveBeenCalled();
  });
  it('unlocks the Wordsmith achievement once, for this session only',async()=>{
    await mount('/#kurtordle');
    await typeGuess('REACT');
    expect(JSON.parse(sessionStorage.getItem('kurt-os-achievements'))).toEqual(['wordsmith']);
  });
  describe('the Case-study reader achievement for reading every story',()=>{
    const press=async name=>{await act(async()=>[...host.querySelectorAll('button')].find(button=>button.textContent===name).click());await settle();};
    const toasts=()=>host.querySelector('[data-testid="toasts"]').textContent;
    const saved=()=>JSON.parse(sessionStorage.getItem('kurt-os-achievements'));
    const readAll=async()=>{for(const [index,id] of featuredProjectIds.entries()){if(index)await press('Test close story');await press('Test story '+id);}};
    it('waits on the Creative side until the story is closed, then shows once',async()=>{
      await mount('/#about');await readAll();
      expect(featuredProjectIds).toHaveLength(7);
      expect(saved()).toEqual(['reader']);expect(toasts()).toBe('');
      await press('Test close story');
      expect(toasts()).toMatch(/^Achievement unlocked: [^|]+$/);
    });
    it('waits too when the same click earns an achievement and opens a story',async()=>{
      await mount('/#about');await press('Test fifth desk thing');
      expect(saved()).toEqual(['explorer']);expect(toasts()).toBe('');
      await press('Test close story');
      expect(toasts()).toBe('Achievement unlocked: Desk explorer');
    });
    it('is saved on the Professional side without a popup',async()=>{
      sessionStorage.setItem('kurt-os-classic','true');
      await mount('/projects');await readAll();await press('Test close story');
      expect(saved()).toEqual(['reader']);expect(toasts()).toBe('');
    });
  });
  it('unlocks Exterminator after clearing a Bugsweeper board',async()=>{
    await mount('/#bugsweeper');
    const seeded=seed=>()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646;};
    const random=vi.spyOn(Math,'random').mockImplementation(seeded(11));
    const tiles=()=>[...host.querySelectorAll('.retro-sweeper-cell')];
    await act(async()=>tiles()[31].click());
    random.mockRestore();
    const board=createSweeperBoard(9,7,10,31,seeded(11));
    for(const [index,cell] of board.entries()) if(!cell.bug) await act(async()=>tiles()[index].click());
    expect(host.querySelector('.retro-sweeper-counter').textContent).toContain('Board cleared');
    expect(JSON.parse(sessionStorage.getItem('kurt-os-achievements'))).toContain('exterminator');
  });
  it('preserves a solved word game when it is closed and reopened',async()=>{
    await mount('/#kurtordle');
    await typeGuess('REACT');expect(host.querySelector('.retro-game-message').textContent).toContain('Solved: REACT');
    await act(async()=>host.querySelector('[aria-label="Close KurtOrdle window"]').click());await click('Launch word game');
    expect(host.querySelector('.retro-game-message').textContent).toContain('Solved: REACT');
  });
  it('pauses game input behind a modal and when its window is inactive',async()=>{
    await mount('/#bughunter');const arena=host.querySelector('canvas');
    await act(async()=>arena.dispatchEvent(new KeyboardEvent('keydown',{key:' ',bubbles:true})));
    expect(host.querySelector('[data-app-scroll="bughunter"]').textContent).toContain('Bugs squashed: 1');
    await click('Test open modal');expect(arena.dataset.gameActive).toBe('false');
    await act(async()=>arena.dispatchEvent(new KeyboardEvent('keydown',{key:' ',bubbles:true})));
    expect(host.querySelector('[data-app-scroll="bughunter"]').textContent).toContain('Bugs squashed: 1');
    await click('Test close modal');await click('Launch about');expect(arena.dataset.gameActive).toBe('false');
  });
  it('renders terminal input as escaped text and retains its history across reopening',async()=>{
    await mount('/#terminal');
    const command=host.querySelector('[aria-label="Portfolio command"]');
    await act(async()=>{
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(command,'<img src=x onerror=alert(1)>');
      command.dispatchEvent(new Event('input',{bubbles:true}));
    });
    await act(async()=>command.closest('form').dispatchEvent(new Event('submit',{bubbles:true,cancelable:true})));
    expect(host.querySelector('.retro-terminal-output').textContent).toContain('<img src=x onerror=alert(1)>');
    expect(host.querySelector('.retro-terminal-output img')).toBeNull();
    await act(async()=>host.querySelector('[aria-label="Close Terminal window"]').click());await click('Launch terminal');
    expect(host.querySelector('.retro-terminal-output').textContent).toContain('<img src=x onerror=alert(1)>');
  });
  it('keeps contact drafts on server failure and clears them only after success',async()=>{
    vi.stubGlobal('fetch',vi.fn().mockResolvedValueOnce({ok:true,json:async()=>({success:false,message:'Please try again.'})}).mockResolvedValueOnce({ok:true,json:async()=>({success:true})}));
    await mount('/#contact');await click('Fill test draft');
    await act(async()=>host.querySelector('.retro-mail-form').dispatchEvent(new Event('submit',{bubbles:true,cancelable:true})));
    expect(host.querySelector('.retro-mail-status').textContent).toBe('Please try again.');expect(host.querySelector('input[name="name"]').value).toBe('Recruiter');
    await act(async()=>host.querySelector('.retro-mail-form').dispatchEvent(new Event('submit',{bubbles:true,cancelable:true})));
    expect(host.querySelector('.retro-mail-status').textContent).toContain('Message sent');expect(host.querySelector('input[name="name"]').value).toBe('');expect(fetch).toHaveBeenCalledTimes(2);
  });
});
