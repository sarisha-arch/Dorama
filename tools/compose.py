"""Original miniature score for Dorama. Rebuild with Python, numpy, scipy and ffmpeg.
No recordings, samples, soundfonts or network services used.
Run: python tools/compose.py
"""
from pathlib import Path
import math, subprocess
import numpy as np
from scipy import signal
from scipy.io.wavfile import write
from tempfile import TemporaryDirectory
OUT=Path(__file__).resolve().parents[1]/'assets'/'music'
OUT.mkdir(exist_ok=True,parents=True)
SR=32000
TWO=2*np.pi
hz=lambda m: 440*2**((m-69)/12)
def wave(t,f,phase=0): return np.sin(TWO*f*t+phase)
def lp(x,f): return signal.sosfilt(signal.butter(2,f,fs=SR,output='sos'),x)
def hp(x,f): return signal.sosfilt(signal.butter(2,f,btype="high",fs=SR,output='sos'),x)
def compose(name,bpm,shadow,seed):
    rng=np.random.default_rng(seed)
    beat=60/bpm
    n=round(SR*beat*48)
    mix=np.zeros((n,2),dtype=np.float32)
    def place(s,t,p,g):
        a=round(t*SR)%n; pan=(p+1)*np.pi/4
        v=s[:,None]*(g*np.array([[np.cos(pan),np.sin(pan)]])); k=min(n-a,len(s))
        mix[a:a+k]+=v[:k]
        if k<len(v): mix[:len(v)-k]+=v[k:]
    def keys(m,t,note,g,p):
        f=hz(m)
        dur=note+.95; x=np.arange(int(SR*dur))/SR; y=np.zeros_like(x)
        # Three slightly apart strings per struck key; soft hammer, damped inharmonic partials.
        for harm,amp in enumerate([1,.495,.26,.14,.075,.045,.02],1):
            if f*harm>SR*.42: break
            ff=f*harm*np.sqrt(1+.000075*harm*harm); bright=np.exp(-x*(.58+harm*.39)*(f/285)**.3)
            sustain=.65*wave(x,ff)+.24*wave(x,ff*1.00107)+.11*wave(x,ff*.99916)
            y+=amp*bright*sustain
        y=y*(1-np.exp(-x*205))*np.exp(-np.maximum(x-note,0)*5.8)
        y+=lp(rng.normal(0,.039,len(x)),1700)*np.exp(-x*56)*(1-np.exp(-x*530))
        y[-200:]*=np.linspace(1,0,200)
        place(y,t,p,g)
    def strings(m,t,d,g,p,dark=False):
        x=np.arange(int(SR*d))/SR; f=hz(m); vib=4.7+.3*rng.random()
        evolve=(1-np.exp(-x/1.1))
        inst=f*(1+.0026*np.sin(TWO*vib*x+.25*np.sin(TWO*.8*x))*evolve+.0011*np.sin(x*2.9))
        phase=TWO*np.cumsum(inst)/SR
        y=np.zeros_like(x)
        for h in range(1,15):
            # Cello body response and a second distant bowed string.
            freq=h*f
            amp=(.42+.66*np.exp(-((freq-330)/140)**2)+.32*np.exp(-((freq-580)/160)**2))*np.exp(-freq/(1900 if dark else 2600))/h**.95
            y+=amp*(np.sin(h*phase)+.23*np.sin(h*phase*1.00185+.18*h))
        attack=min(.6,d*.19); rel=min(.75,d*.28)
        env=np.sin(np.minimum(1,x/attack)*np.pi/2)**2*np.sin(np.minimum(1,(d-x)/rel)*np.pi/2)**2
        y+=.016*lp(hp(rng.standard_normal(len(x)),480),2100)
        place(y*env*(.81+.17*np.sin(np.pi*x/d)),t,p,g)
    def bell(m,t,g,p):
        f=hz(m); x=np.arange(SR*4)/SR
        s=sum(amp*wave(x,f*part)*np.exp(-x*dec) for part,amp,dec in [(1,.58,.9),(2.01,.22,1.3),(2.69,.13,2.1),(4.13,.052,3.8),(5.37,.032,5.)])
        s*=(1-np.exp(-x*120))*np.minimum(1,(4-x)*4)
        place(s,t,p,g)
    # 16 bars in triple metre. Independent chord voicings, not a quoted song.
    harmony=[(50,57,62,65,69),(46,53,60,65,67),(53,60,64,67,69),(48,55,62,64,67),
             (43,55,62,65,69),(46,53,57,62,65),(45,52,59,62,64),(45,52,61,64,67),
             (50,57,62,65,72),(48,55,60,64,69),(46,53,57,62,67),(41,53,60,64,69),
             (43,55,58,62,65),(46,53,60,62,65),(45,52,59,62,64),(45,52,57,61,64)]
    # (bar, beat, midi, beat length): image of a question overheard twice.
    motif=[(0,.68,69,1.2),(1,.05,72,1.45),(1,2.03,67,.62),(2,.03,69,2.1),
           (3,1.48,64,.55),(3,2.19,67,.7),(4,.1,65,1.55),(5,.1,62,2.3),
           (6,1.45,64,.62),(6,2.27,65,.56),(7,.28,61,1.65),(8,.7,69,1.15),
           (9,.04,76,1.31),(9,2.04,72,.72),(10,.09,74,1.87),(11,1.35,69,1.24),
           (12,.13,70,1.76),(13,.15,67,.9),(13,1.58,65,.99),(14,.54,64,1.97),(15,.17,61,1.7)]
    if shadow:
        motif=[(0,1.46,69,1.1),(1,.09,65,1.7),(2,.48,64,2),(3,1.56,67,1),(4,.06,62,2),(6,.13,64,1.7),(7,1.53,61,.96),(8,.3,69,1.2),(8,2.06,72,.69),(9,.32,67,2.1),(10,.09,65,2.15),(11,2.1,69,.78),(12,.25,70,1.8),(13,.64,65,1.7),(14,.41,64,1.56),(15,1.45,61,1.3)]
    for b,ch in enumerate(harmony):
        now=3*b*beat
        # Broken, lightly swung bass accompaniment with deliberately spacious bars.
        for j,k in enumerate(([0,1,3] if b%3==0 else [0,2,1]) if not shadow else [0,1]):
            when=([0,1.49,2.18] if not shadow else [.0,1.78])[j]
            keys(ch[k]-(12 if j==0 and shadow else 0),now+when*beat+rng.uniform(-.014,.014),beat*(1.55 if j==0 else .92),(.21 if j==0 else .11)*rng.uniform(.87,1.04),-.22+j*.1)
        if b%2==0:
            strings(ch[0]-(12 if ch[0]>44 else 0),now-.12,beat*5.82,.29 if shadow else .195,-.32,True)
        if b%4!=3:
            strings(ch[2]-12,now+.22*beat,beat*2.93,.115 if shadow else .091,.23,True)
        if b in [3,7,9,13,15]: bell(ch[3]+12,now+beat*(2.18 if b%3 else .18),.055 if shadow else .036,.46)
    for i,(b,s,m,d) in enumerate(motif):
        t=(3*b+s)*beat+rng.uniform(-.023,.022)
        if shadow and i%3!=1:
            strings(m-12,t,d*beat+.66,.232,.13)
            if i%2==0: keys(m,t+.025,d*beat,.075,.21)
        else:
            keys(m,t,d*beat+.12,rng.uniform(.25,.34),.12+.05*np.sin(i))
        if not shadow and b>=8 and i%2==0: strings(m-12,t-.13,d*beat+.58,.132,.29)
    # Continuous breathing room tone: periodic (wrapped) band-limited texture, no sampled rain.
    for side in range(2):
        white=rng.standard_normal(n)
        rain=lp(hp(np.r_[white[-10000:],white],550),2800)[10000:]
        wind=lp(np.r_[white[-10000:],white],230)[10000:]
        pos=np.arange(n)/n
        mix[:,side]+=.0045*rain*(.8+.15*np.sin(TWO*3*pos+side))+.014*wind*(.8+.16*np.cos(TWO*2*pos))
    # Stereo chamber impulse; circular convolution preserves reverb across the loop.
    space=mix.copy(); mono=mix.sum(axis=1)*.52
    for side in range(2):
        x=np.arange(int(SR*(2.35 if shadow else 1.97)))/SR
        ir=lp(rng.standard_normal(len(x)),3400)*np.exp(-x*(3.25 if shadow else 4.0))*np.minimum(1,x*15)
        ir=.235*ir/np.sqrt(np.sum(ir*ir))
        for t,g in [(.031,.091),(.049,.074),(.081,.061),(.13,.04)]:
            ir[int((t+side*.006)*SR)]+=g
        rv=signal.fftconvolve(mono,ir); space[:,side]+=rv[:n]; space[:len(rv)-n,side]+=rv[n:]
    # Guard headroom; deterministic loudness and finite endpoints.
    gain=.145/np.sqrt(np.mean(space**2))
    master=np.tanh(space*gain*1.2)*.86
    with TemporaryDirectory() as td:
        tmp=Path(td)/'loop.wav'; write(tmp,SR,(master*32767).astype('<i2'))
        subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',str(tmp),'-c:a','libvorbis','-q:a','3.5','-metadata',f'title={name.capitalize()}','-metadata','album=Dorama • Odcinek 1',str(OUT/(name+'.ogg'))],check=True)
    print(name,'seconds',round(n/SR,3),'peak',round(float(np.max(np.abs(master))),4),'RMS',round(float(np.sqrt(np.mean(master**2))),4))
if __name__=='__main__':
    compose('odblask',71,False,1341)
    compose('lustro',65,True,1342)
