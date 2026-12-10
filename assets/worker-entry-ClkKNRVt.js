(function(){var e=class{mounts=/* @__PURE__ */ new Map;writeLayer;defaultFs;constructor(e,t){this.defaultFs=e,this.writeLayer=t}mount(e,t){this.mounts.set(this.normalizePath(e),t)}async clearMount(e){let t=this.normalizePath(e),n=this.mounts.get(t);n&&typeof n.clear==`function`&&await n.clear()}getFs(e){let t=this.normalizePath(e),n=``,r=this.defaultFs;for(let[e,i]of this.mounts)(t===e||t.startsWith(e+`/`))&&e.length>n.length&&(n=e,r=i);let i=n?t.slice(n.length)||`/`:t;return{fs:r,relativePath:i}}async readFile(e){let t=await this.writeLayer.readFile(e);if(t)return t;let{fs:n,relativePath:r}=this.getFs(e);return n.readFile(r)}async writeFile(e,t){let{fs:n,relativePath:r}=this.getFs(e);return await n.writeFile(r,t)?!0:this.writeLayer.writeFile(e,t)}async exists(e){if(await this.writeLayer.exists(e))return!0;let{fs:t,relativePath:n}=this.getFs(e);return t.exists(n)}async stat(e){let t=await this.writeLayer.stat(e);if(t)return t;let{fs:n,relativePath:r}=this.getFs(e);return n.stat(r)}async readdir(e){let t=this.normalizePath(e),{fs:n,relativePath:r}=this.getFs(e),i=new Set(await n.readdir(r)),a=await this.writeLayer.readdir(t);for(let e of a)i.add(e);let o=t===`/`?`/`:t+`/`;for(let e of this.mounts.keys())if(e.startsWith(o)&&e!==t){let t=e.slice(o.length);t.includes(`/`)||i.add(t)}return[...i]}async deleteFile(e){let{fs:t,relativePath:n}=this.getFs(e);return t.deleteFile(n)}async mkdir(e){let{fs:t,relativePath:n}=this.getFs(e);return await t.exists(n)||await t.mkdir(n)?!0:this.writeLayer.mkdir(e)}hasSyncMethod(e,t){return typeof e[t]==`function`}readFileSync(e){if(this.hasSyncMethod(this.writeLayer,`readFileSync`)){let t=this.writeLayer.readFileSync(e);if(t)return t}let{fs:t,relativePath:n}=this.getFs(e);return this.hasSyncMethod(t,`readFileSync`)?t.readFileSync(n):null}writeFileSync(e,t){let{fs:n,relativePath:r}=this.getFs(e);this.hasSyncMethod(n,`writeFileSync`)?n.writeFileSync(r,t):this.hasSyncMethod(this.writeLayer,`writeFileSync`)&&this.writeLayer.writeFileSync(e,t)}statSync(e){if(this.hasSyncMethod(this.writeLayer,`statSync`)){let t=this.writeLayer.statSync(e);if(t)return t}let{fs:t,relativePath:n}=this.getFs(e);return this.hasSyncMethod(t,`statSync`)?t.statSync(n):null}readdirSync(e){let t=this.normalizePath(e),n=/* @__PURE__ */ new Set,{fs:r,relativePath:i}=this.getFs(e);if(this.hasSyncMethod(r,`readdirSync`))for(let e of r.readdirSync(i))n.add(e);if(this.hasSyncMethod(this.writeLayer,`readdirSync`))for(let e of this.writeLayer.readdirSync(t))n.add(e);let a=t===`/`?`/`:t+`/`;for(let e of this.mounts.keys())if(e.startsWith(a)&&e!==t){let t=e.slice(a.length);t.includes(`/`)||n.add(t)}return[...n]}existsSync(e){if(this.hasSyncMethod(this.writeLayer,`existsSync`)&&this.writeLayer.existsSync(e))return!0;let{fs:t,relativePath:n}=this.getFs(e);return this.hasSyncMethod(t,`existsSync`)?t.existsSync(n):!1}mkdirSync(e){let{fs:t,relativePath:n}=this.getFs(e);this.hasSyncMethod(t,`mkdirSync`)?t.mkdirSync(n):this.hasSyncMethod(this.writeLayer,`mkdirSync`)&&this.writeLayer.mkdirSync(e)}deleteFileSync(e){let{fs:t,relativePath:n}=this.getFs(e);return this.hasSyncMethod(t,`deleteFileSync`)?t.deleteFileSync(n):!1}normalizePath(e){let t=e.split(`/`).filter(e=>e&&e!==`.`),n=[];for(let e of t)e===`..`?n.pop():n.push(e);return`/`+n.join(`/`)}};function t(){return`asyncify`}var n=class{async fetch(e,t={}){let n=t.followRedirects===!1?`manual`:`follow`,r=await fetch(e,{redirect:n});return{status:r.status,headers:Object.fromEntries(r.headers.entries()),body:new Uint8Array(await r.arrayBuffer())}}},r=class{runner;tty;vfs;cwd=`/home/user`;env={PATH:`/usr/bin`,HOME:`/home/user`,TERM:`xterm-256color`};history=[];historyIndex=-1;MAX_HISTORY=200;constructor(e,t,n){this.runner=e,this.tty=t,this.vfs=n??null}async start(){for(this.tty.writeLine(`Browser Toolchain Shell`),this.tty.writeLine(`Type "help" for available commands.
`);;){this.tty.write(`\x1b[32m${this.cwd}\x1b[0m $ `);let e=await this.readLine();if(e.trim()&&(this.addHistory(e.trim()),await this.execute(e.trim())===-1))return}}async execute(e){let[t,...n]=this.parseCommand(e),r=`[Emception:Shell]`;switch(t){case`cd`:return this.builtinCd(n);case`pwd`:return this.tty.writeLine(this.cwd),0;case`env`:for(let[e,t]of Object.entries(this.env))this.tty.writeLine(`${e}=${t}`);return 0;case`echo`:return this.tty.writeLine(n.join(` `)),0;case`export`:{let[e,...t]=(n[0]??``).split(`=`);return e&&(this.env[e]=t.join(`=`).trim()),0}case`ls`:return this.builtinLs(n);case`cat`:return this.builtinCat(n);case`mkdir`:return this.builtinMkdir(n);case`rm`:return this.builtinRm(n);case`touch`:return this.builtinTouch(n);case`write`:return this.builtinWrite(n);case`history`:for(let e=0;e<this.history.length;e++)this.tty.writeLine(`  ${e+1}  ${this.history[e]}`);return 0;case`clear`:return this.tty.clear(),0;case`curl`:case`wget`:return this.builtinCurl(n);case`help`:return this.tty.writeLine(`Built-in: cd, pwd, export, env, echo, ls, cat, mkdir, rm, touch, write, curl, wget, history, clear, help, exit`),this.tty.writeLine(`Tools: emcc, em++, clang, clang++, python3, wasm-opt, ninja, cmake`),0;case`exit`:return-1;default:{let e=t.replace(/^\.\//,``);if(e.endsWith(`.wasm`)){let t=this.tty,i=this.resolvePath(e);console.log(`${r} Running WASM binary: ${i}`);let a=performance.now();t.enterExclusiveStdin?.(),t.setStdinEcho?.(!0);let o;try{o=await this.runner.run(`wasi-run`,[`wasi-run`,i,...n],{env:this.env,cwd:this.cwd,onStdout:e=>this.tty.write(e.replace(/\n/g,`\r
`)),onStderr:e=>this.tty.write(`\x1b[31m${e.replace(/\n/g,`\r
`)}\x1b[0m`),stdin:t.supportsSynchronousExclusiveStdin&&t.readByteExclusive?()=>t.readByteExclusive():()=>-1})}finally{t.setStdinEcho?.(!1),t.exitExclusiveStdin?.()}return console.log(`${r} WASM "${i}" finished: exitCode=${o.exitCode} in ${(performance.now()-a).toFixed(1)}ms`),o.exitCode!==0&&this.tty.writeError(`Exit code: ${o.exitCode}`),o.exitCode}console.log(`${r} Executing external tool: ${t} [${[t,...n].map(e=>`"${e}"`).join(`, `)}]`);let i=performance.now(),a=await this.runner.run(t,[t,...n],{env:this.env,cwd:this.cwd,onStdout:e=>this.tty.writeLine(e),onStderr:e=>this.tty.writeError(e)});return console.log(`${r} Tool "${t}" finished: exitCode=${a.exitCode} in ${(performance.now()-i).toFixed(1)}ms`),a.exitCode!==0&&this.tty.writeError(`Exit code: ${a.exitCode}`),a.exitCode}}}resolvePath(e){return e.startsWith(`/`)?this.normalizePath(e):this.normalizePath(this.cwd+`/`+e)}normalizePath(e){let t=e.split(`/`).filter(e=>e&&e!==`.`),n=[];for(let e of t)e===`..`?n.pop():n.push(e);return`/`+n.join(`/`)}builtinCd(e){let t=e[0]||(this.env.HOME??`/home/user`);return this.cwd=this.resolvePath(t),0}async builtinLs(e){if(!this.vfs)return this.tty.writeError(`ls: VFS not available`),1;let t=e[0]?this.resolvePath(e[0]):this.cwd;try{let e=await this.vfs.overlay.readdir(t);if(e.length===0)this.tty.writeLine(`(empty)`);else{let t=[...e].sort();this.tty.writeLine(t.join(`  `))}return 0}catch(e){return this.tty.writeError(`ls: ${e instanceof Error?e.message:String(e)}`),1}}async builtinCat(e){if(!this.vfs)return this.tty.writeError(`cat: VFS not available`),1;if(e.length===0)return this.tty.writeError(`cat: missing file operand`),1;for(let t of e){let e=this.resolvePath(t),n=await this.vfs.overlay.readFile(e);if(n===null)return this.tty.writeError(`cat: ${t}: No such file`),1;this.tty.writeLine(new TextDecoder().decode(n))}return 0}async builtinMkdir(e){if(!this.vfs)return this.tty.writeError(`mkdir: VFS not available`),1;if(e.length===0)return this.tty.writeError(`mkdir: missing operand`),1;for(let t of e){let e=this.resolvePath(t);await this.vfs.overlay.mkdir(e)||this.tty.writeError(`mkdir: cannot create directory '${t}'`)}return 0}async builtinRm(e){if(!this.vfs)return this.tty.writeError(`rm: VFS not available`),1;if(e.length===0)return this.tty.writeError(`rm: missing operand`),1;for(let t of e){let e=this.resolvePath(t);await this.vfs.overlay.deleteFile(e)||this.tty.writeError(`rm: cannot remove '${t}'`)}return 0}async builtinTouch(e){if(!this.vfs)return this.tty.writeError(`touch: VFS not available`),1;if(e.length===0)return this.tty.writeError(`touch: missing operand`),1;for(let t of e){let e=this.resolvePath(t);await this.vfs.overlay.readFile(e)===null&&await this.vfs.overlay.writeFile(e,/* @__PURE__ */ new Uint8Array)}return 0}async builtinWrite(e){if(!this.vfs)return this.tty.writeError(`write: VFS not available`),1;if(e.length<2)return this.tty.writeError(`Usage: write <file> <content>`),1;let t=this.resolvePath(e[0]),n=e.slice(1).join(` `);return await this.vfs.overlay.writeFile(t,new TextEncoder().encode(n+`
`)),0}async builtinCurl(e){let t=null,n=!1,r=null;for(let i=0;i<e.length;i++)e[i]===`-o`&&i+1<e.length?t=e[++i]:e[i]===`-O`?t=`__auto__`:e[i]===`-s`||e[i]===`--silent`||e[i]===`-q`?n=!0:e[i]===`-L`||e[i]===`--location`||e[i].startsWith(`-`)||(r=e[i]);if(!r)return this.tty.writeError(`Usage: curl [-o file] [-s] URL`),1;t===`__auto__`&&(t=new URL(r).pathname.split(`/`).pop()||`download`),n||this.tty.writeLine(`Fetching ${r}...`);try{let e=await fetch(r,{mode:`cors`,redirect:`follow`});if(!e.ok)return this.tty.writeError(`curl: (${e.status}) ${e.statusText}`),1;let i=new Uint8Array(await e.arrayBuffer());if(t&&this.vfs){let e=this.resolvePath(t);await this.vfs.overlay.writeFile(e,i),n||this.tty.writeLine(`Saved ${i.length} bytes to ${t}`)}else{let e=new TextDecoder().decode(i);this.tty.writeLine(e)}return 0}catch(e){let t=e instanceof Error?e.message:String(e);return t.includes(`Failed to fetch`)||t.includes(`NetworkError`)||t.includes(`CORS`)?(this.tty.writeError(`curl: CORS blocked by ${new URL(r).hostname}`),this.tty.writeError(`  The remote server does not allow cross-origin requests from the browser.`),this.tty.writeError(`  Try a CORS-friendly API (e.g. httpbin.org, jsonplaceholder.typicode.com).`)):this.tty.writeError(`curl: ${t}`),1}}addHistory(e){this.history.length>0&&this.history[this.history.length-1]===e||(this.history.push(e),this.history.length>this.MAX_HISTORY&&this.history.shift(),this.historyIndex=-1)}async readLine(){let e=``,t=0;this.historyIndex=-1;let n=``;for(;;){let r=this.tty.readByte(),i=r===null?null:typeof r.then==`function`?await r:r;if(i!==null){if(i===13||i===10)return this.tty.writeLine(``),e;if(i===127||i===8)t>0&&(e=e.slice(0,t-1)+e.slice(t),t--,this.tty.write(`\b \b`));else if(i===27){let r=this.tty.readByte();if((typeof r.then==`function`?await r:r)===91){let r=this.tty.readByte(),i=typeof r.then==`function`?await r:r;i===65?this.history.length>0&&(this.historyIndex===-1?(n=e,this.historyIndex=this.history.length-1):this.historyIndex>0&&this.historyIndex--,this.clearLine(e),e=this.history[this.historyIndex],t=e.length,this.tty.write(e)):i===66&&this.historyIndex!==-1&&(this.historyIndex<this.history.length-1?(this.historyIndex++,this.clearLine(e),e=this.history[this.historyIndex]):(this.historyIndex=-1,this.clearLine(e),e=n),t=e.length,this.tty.write(e))}}else if(i===9){let n=this.tabComplete(e);n&&n!==e&&(this.clearLine(e),e=n,t=e.length,this.tty.write(e))}else if(i>=32){let n=String.fromCharCode(i);e=e.slice(0,t)+n+e.slice(t),t++,this.tty.write(n)}}}}clearLine(e){for(let t=0;t<e.length;t++)this.tty.write(`\b \b`)}tabComplete(e){let t=e.split(/\s+/),n=t[t.length-1]??``;if(!n)return null;if(t.length===1){let t=(/* @__PURE__ */ `cd.pwd.env.echo.export.ls.cat.mkdir.rm.touch.write.curl.wget.history.clear.help.exit.clang.clang++.emcc.em++.python3.wasm-opt.lld.wasm-ld.llvm-nm.llvm-ar.llvm-objcopy.llc.ninja.cmake`.split(`.`)).filter(e=>e.startsWith(n));if(t.length===1)return t[0]+` `;if(t.length>1)return this.tty.writeLine(``),this.tty.writeLine(t.join(`  `)),e}return null}parseCommand(e){let t=[],n=``,r=null;for(let i of e)r?i===r?r=null:n+=i:i===`"`||i===`'`?r=i:i===` `||i===`	`?n&&=(t.push(n),``):n+=i;return n&&t.push(n),t}},i=`"""
Python subprocess shim for Emscripten driver integration.

When emcc.py calls subprocess.run() or subprocess.Popen, this shim
intercepts the call and routes it through the ToolRunner instead of
spawning a real process (impossible in the browser).

Communication protocol:
  1. Write JSON request to /tmp/.subprocess_request
  2. Open /tmp/__dispatch_subprocess__ for reading — this triggers the
     patched ___syscall_openat in python.mjs which calls
     Module["subprocessDispatch"]() via Asyncify.handleAsync
  3. subprocessDispatch runs the tool and writes results to /tmp/
  4. Read exit code from /tmp/__dispatch_subprocess__
  5. Read stdout/stderr from /tmp/.subprocess_stdout and /tmp/.subprocess_stderr
  6. Remove /tmp/__dispatch_subprocess__ so next dispatch re-triggers the hook

This file is injected into CPython's module path as \`subprocess.py\`,
replacing the standard library's subprocess module.
"""

import os
import json
import shlex

class CompletedProcess:
    def __init__(self, args, returncode, stdout=b'', stderr=b''):
        self.args = args
        self.returncode = returncode
        self.stdout = stdout
        self.stderr = stderr

DEVNULL = -3
PIPE = -1
STDOUT = -2

def _dispatch(cmd_str, cwd=None, input_data=None):
    """Dispatch a subprocess via file-based IPC + os.system JSPI bridge."""
    # Log every dispatch for debugging
    try:
        with open('/tmp/subprocess_dispatch.log', 'a') as _dlog:
            _dlog.write(f'_dispatch called: cmd={cmd_str}\\n')
    except: pass

    request = json.dumps({'cmd': cmd_str, 'cwd': cwd or ''})
    with open('/tmp/.subprocess_request', 'w') as f:
        f.write(request)

    # Write input data (stdin) if provided
    if input_data is not None:
        stdin_str = input_data if isinstance(input_data, str) else input_data.decode('utf-8', errors='replace')
        with open('/tmp/.subprocess_stdin', 'w') as f:
            f.write(stdin_str)
    else:
        # Remove any stale stdin file
        try:
            os.unlink('/tmp/.subprocess_stdin')
        except (FileNotFoundError, OSError):
            pass

    # Trigger dispatch via file open — uses __syscall_openat → Asyncify.
    # os.system() uses __emscripten_system which is NOT properly Asyncify-
    # instrumented through CPython's indirect call dispatch (tp_call etc.),
    # causing 'unreachable' WASM traps. File open goes through __syscall_openat
    # which IS in ASYNCIFY_IMPORTS and works reliably.
    # The patched ___syscall_openat in python.mjs intercepts this path,
    # calls Module["subprocessDispatch"]() via Asyncify.handleAsync,
    # which runs the tool and writes results to /tmp/.
    with open('/tmp/__dispatch_subprocess__', 'r') as f:
        rc = int(f.read().strip() or '1')
    # Remove trigger file so next dispatch re-triggers the async onPreOpen hook
    # (otherwise isCachedSync finds stale data and skips the hook)
    try:
        os.unlink('/tmp/__dispatch_subprocess__')
    except (FileNotFoundError, OSError):
        pass

    stdout = ''
    stderr = ''
    try:
        with open('/tmp/.subprocess_stdout', 'r') as f:
            stdout = f.read()
    except (FileNotFoundError, OSError):
        pass
    try:
        with open('/tmp/.subprocess_stderr', 'r') as f:
            stderr = f.read()
    except (FileNotFoundError, OSError):
        pass

    # Clean up IPC files
    for p in ['/tmp/.subprocess_request', '/tmp/.subprocess_stdout', '/tmp/.subprocess_stderr', '/tmp/.subprocess_stdin']:
        try:
            os.unlink(p)
        except (FileNotFoundError, OSError):
            pass

    return rc, stdout, stderr

def run(args, capture_output=False, text=False, cwd=None, env=None,
        check=False, input=None, timeout=None, **kwargs):
    stdout_mode = kwargs.get('stdout', None)
    stderr_mode = kwargs.get('stderr', None)

    if isinstance(args, str):
        cmd = args
    else:
        cmd = shlex.join(args) if hasattr(shlex, 'join') else ' '.join(str(a) for a in args)

    rc, out, err = _dispatch(cmd, cwd, input_data=input)

    if text:
        stdout = out
        stderr = err
    else:
        stdout = out.encode('utf-8', errors='replace') if isinstance(out, str) else out
        stderr = err.encode('utf-8', errors='replace') if isinstance(err, str) else err

    # If stdout/stderr were not requested (not PIPE), don't capture
    if not capture_output and stdout_mode != PIPE:
        stdout = b'' if not text else ''
    if not capture_output and stderr_mode != PIPE:
        stderr = b'' if not text else ''

    result = CompletedProcess(args, rc, stdout, stderr)
    if check and rc != 0:
        raise CalledProcessError(rc, args, stdout, stderr)
    return result

def call(args, **kwargs):
    return run(args, **kwargs).returncode

def check_call(args, **kwargs):
    return run(args, check=True, **kwargs).returncode

def check_output(args, **kwargs):
    return run(args, capture_output=True, check=True, **kwargs).stdout

class Popen:
    def __init__(self, args, stdin=None, stdout=None, stderr=None,
                 cwd=None, env=None, **kwargs):
        self.args = args
        if isinstance(args, str):
            cmd = args
        else:
            cmd = shlex.join(args) if hasattr(shlex, 'join') else ' '.join(str(a) for a in args)
        rc, out, err = _dispatch(cmd, cwd)
        self.returncode = rc
        if isinstance(out, str):
            self.stdout = out.encode('utf-8', errors='replace')
        else:
            self.stdout = out
        if isinstance(err, str):
            self.stderr = err.encode('utf-8', errors='replace')
        else:
            self.stderr = err
        self.pid = 0

    def communicate(self, input=None, timeout=None):
        return self.stdout, self.stderr

    def wait(self, timeout=None):
        return self.returncode

    def poll(self):
        return self.returncode

    def kill(self):
        pass

    def terminate(self):
        pass

    def __enter__(self):
        return self

    def __exit__(self, *args):
        pass

class SubprocessError(Exception):
    pass

class CalledProcessError(SubprocessError):
    def __init__(self, returncode, cmd, output=None, stderr=None):
        self.returncode = returncode
        self.cmd = cmd
        self.output = output
        self.stderr = stderr

class TimeoutExpired(SubprocessError):
    def __init__(self, cmd, timeout, output=None, stderr=None):
        self.cmd = cmd
        self.timeout = timeout
        self.output = output
        self.stderr = stderr
`;let a=/* @__PURE__ */ new Map,o=`[Emception:WasmLoader]`;async function s(e,t){let n=a.get(e);if(n)return console.log(`${o} loadModuleFactory: ${e} — CACHE HIT`),n;let r=performance.now(),i=t.importFn??(e=>import(
/* @vite-ignore */
/* webpackIgnore: true */
e)),s=t.getGlueUrl(e);if(console.log(`${o} loadModuleFactory: ${e} — importing glue from ${s}...`),t.patchGlueContent)try{let e=await fetch(s);if(!e.ok)throw Error(`HTTP ${e.status}`);let n=await e.text();n=t.patchGlueContent(n);let r=new Blob([n],{type:`application/javascript`});s=URL.createObjectURL(r),console.log(`${o}   Glue patched at runtime, new blob URL created`)}catch(e){console.warn(`${o}   Failed to patch glue content, using original:`,e)}let c;try{let e=performance.now(),t=await i(s);console.log(`${o}   Glue JS imported in ${(performance.now()-e).toFixed(1)}ms`);let n=t.default??t.createModule;if(typeof n!=`function`){let e=Object.keys(t).join(`, `)||`(none)`;throw console.error(`${o}   Glue at ${s} did not export a factory. Found keys: ${e}`),Error(`WASM glue at ${s} did not export a factory function. Found keys: ${e}`)}c=n}catch(t){throw console.error(`${o} ❌ Failed to load WASM module factory for ${e}:`,t),Error(`Could not load WASM module at ${s}: ${t instanceof Error?t.message:String(t)}`)}return a.set(e,c),console.log(`${o} loadModuleFactory: ${e} — ready in ${(performance.now()-r).toFixed(1)}ms`),c}let c=`[Emception:VFSFS]`;function l(e){let t=e.split(`/`).filter(e=>e&&e!==`.`),n=[];for(let e of t)e===`..`?n.pop():n.push(e);return`/`+n.join(`/`)}function u(e){return e===`/`||e.startsWith(`/dev`)||e.startsWith(`/proc`)}function d(e){return e===`/tmp/__dispatch_subprocess__`||e.startsWith(`/tmp/.subprocess_`)}function f(e){let t=l(e);return t===`/tmp`||t.startsWith(`/tmp/`)?!d(t):t===`/home/user`||t.startsWith(`/home/user/`)?!t.startsWith(`/home/user/.emscripten_cache`):!1}function p(e,t){for(let[n,r]of t){if(e===n)return r;if(e.startsWith(n+`/`))return r+e.slice(n.length)}return e}function m(e,t,n,r,i,a,o){let s=16877,d=33261;function f(e){if(e.__vfsPath)return e.__vfsPath;let t=[],n=e;for(;n&&n!==n.parent;)t.unshift(n.name),n=n.parent;let r=e.mount?.mountpoint||``,i=t.join(`/`);return l(r+(i?`/`+i:``))}function m(){return o?.HEAPU8 instanceof Uint8Array?o.HEAPU8:o?.HEAP8 instanceof Int8Array?new Uint8Array(o.HEAP8.buffer):null}let h={lookup(i,a){let o=l(f(i)+`/`+a),c=p(o,n);if(i.contents&&i.contents[a])return i.contents[a];let u=t.statSync(c);if(!u){if(r.has(o)){let t=e.createNode(i,a,d,0);return t.__vfsPath=o,t.node_ops=h,t.stream_ops=g,t.usedBytes=r.get(o).length,t}let t=o+`/`;for(let n of r.keys())if(n.startsWith(t)){let t=e.createNode(i,a,s,0);return t.__vfsPath=o,t.node_ops=h,t.stream_ops=g,t.contents={},t}throw new e.ErrnoError(44)}let m=u.type===`dir`?s:d,_=e.createNode(i,a,m,0);return _.__vfsPath=o,_.node_ops=h,_.stream_ops=g,u.type===`dir`?_.contents={}:_.usedBytes=u.size,_},getattr(i){let a=f(i),o=p(a,n),s=t.statSync(o),c=e.isDir(i.mode),l=c?4096:r.get(a)?.length??s?.size??0,u=s?.mtimeNs?Number(s.mtimeNs/1000000n):Date.now();return{dev:1,ino:i.id,mode:i.mode,nlink:c?2:1,uid:0,gid:0,rdev:0,size:l,atime:new Date(u),mtime:new Date(u),ctime:new Date(u),blksize:4096,blocks:Math.ceil(l/512)}},readdir(e){let i=f(e),a=p(i,n),o=/* @__PURE__ */ new Set([`.`,`..`]),s=t.readdirSync(a);for(let e of s)o.add(e);if(e.contents)for(let t of Object.keys(e.contents))o.add(t);let c=i===`/`?`/`:i+`/`;for(let e of r.keys())if(e.startsWith(c)){let t=e.slice(c.length).split(`/`)[0];t&&o.add(t)}return[...o]},mknod(n,i,a){let o=l(f(n)+`/`+i),s=e.createNode(n,i,a,0);if(s.__vfsPath=o,s.node_ops=h,s.stream_ops=g,e.isDir(a)){s.contents={};try{t.mkdirSync(o)}catch{}}else s.usedBytes=0,r.set(o,/* @__PURE__ */ new Uint8Array);return s},unlink(e,n){let a=l(f(e)+`/`+n);if(i.has(a)||r.delete(a),e.contents&&delete e.contents[n],!i.has(a))try{t.deleteFileSync(a)}catch{}},rmdir(e,n){let r=l(f(e)+`/`+n);e.contents&&delete e.contents[n];try{t.deleteFileSync(r)}catch{}},rename(e,n,i){let a=f(e),o=l(f(n)+`/`+i),s=r.get(a);if(s){r.set(o,s),r.delete(a),t.writeFileSync(o,s);try{t.deleteFileSync(a)}catch{}}e.__vfsPath=o,e.name=i},setattr(e,t){if(t.mode!==void 0&&(e.mode=t.mode),t.size!==void 0){let n=t.size,i=f(e),a=r.get(i);if(a){if(n===0)r.set(i,/* @__PURE__ */ new Uint8Array);else if(n<a.length)r.set(i,a.slice(0,n));else if(n>a.length){let e=new Uint8Array(n);e.set(a),r.set(i,e)}}e.usedBytes=n}}},g={open(i){let o=i.node;if(e.isDir(o.mode))return;let s=f(o);if(a.opens++,a.opens<=20&&console.log(`${c} [stream.open #${a.opens}] ${s} hasData=${r.has(s)}`),!r.has(s)){let e=p(s,n),i=t.readFileSync(e);i&&r.set(s,i)}},read(e,t,n,i,a){let o=f(e.node),s=r.get(o);if(!s||a>=s.length)return 0;let c=Math.min(i,s.length-a);return t.set(s.subarray(a,a+c),n),c},write(e,n,i,o,s){let l=e.node,d=f(l),p=r.get(d)??/* @__PURE__ */ new Uint8Array,m=s+o;if(m>p.length){let e=new Uint8Array(m);e.set(p),p=e}if(p.set(n.subarray(i,i+o),s),r.set(d,p),l.usedBytes=p.length,a.writes++,a.bytes+=o,(a.writes<=20||a.writes%100==0)&&console.log(`${c} [stream.write #${a.writes}] ${d} +${o}B @${s} (total=${p.length}B, accBytes=${a.bytes})`),!u(d))try{t.writeFileSync(d,p)}catch{}return o},close(n){let i=n.node;if(e.isDir(i.mode))return;let a=f(i),o=r.get(a);if(o&&!u(a))try{t.writeFileSync(a,o)}catch{}},mmap(t,n,i,s,l){let u=t.node;if(!e.isFile(u.mode))throw new e.ErrnoError(43);let d=o?._malloc,p=m();if(typeof d!=`function`||!p)throw new e.ErrnoError(43);let h=d(n);if(!h)throw new e.ErrnoError(48);let g=f(u),_=r.get(g);if(_&&i<_.length){let e=Math.min(_.length,i+n);p.set(_.subarray(i,e),h)}return a.mmaps++,(a.mmaps<=20||a.mmaps%100==0)&&console.log(`${c} [stream.mmap #${a.mmaps}] ${g} len=${n} pos=${i} ptr=${h}`),{ptr:h,allocated:!0}},msync(e,t,n,r,i){return g.write(e,t,0,r,n),0},llseek(t,n,i){let a=f(t.node),o=r.get(a)?.length??0,s=t.position;if(i===0?s=n:i===1?s+=n:i===2&&(s=o+n),s<0)throw new e.ErrnoError(28);return s}};return{mount(t){let n=e.createNode(null,`/`,s,0);return n.__vfsPath=t.mountpoint,n.node_ops=h,n.stream_ops=g,n.contents={},n},createNode:e.createNode,node_ops:h,stream_ops:g}}function h(e,t,n,r){let i=r.pathAliases??/* @__PURE__ */ new Map,a=/* @__PURE__ */ new Map,o=/* @__PURE__ */ new Set,s=/* @__PURE__ */ new Set,h={opens:0,writes:0,bytes:0,mmaps:0},g=m(e,n,i,a,o,h,r.runtime);e.filesystems=e.filesystems||{},e.filesystems.VFSFS=g;for(let t of r.mountPoints){try{e.mkdirTree(t)}catch{}try{e.mount(g,{},t),console.log(`${c} Mounted VFSFS at ${t}`)}catch(e){console.warn(`${c} Failed to mount at ${t}:`,e)}}function _(t){if(t.startsWith(`/`))return t;try{let n=e.cwd?.()??`/`;return n===`/`?`/`+t:n+`/`+t}catch{return`/`+t}}async function v(e){let t=l(_(e));if(u(t)||t===`/`||d(t)||f(t)||a.has(t)||s.has(t))return;let r=p(t,i),o=n.readFileSync(r);if(o){a.set(t,o);return}let c=n.statSync(r);if(!c){s.add(t);return}if(c.type!==`file`)return;let m=await n.fetchFile(r);if(m)a.set(t,m);else{let e=t+`/`,n=!1;for(let t of a.keys())if(t.startsWith(e)){n=!0;break}n||s.add(t)}}async function y(e){let t=l(_(e));if(u(t)||t===`/`||d(t)||f(t)||a.has(t)||s.has(t))return;let r=p(t,i),o=n.statSync(r);if(o!==null){if(o.type===`file`){let e=n.readFileSync(r);e&&a.set(t,e)}return}let c=t+`/`,m=!1;for(let e of a.keys())if(e.startsWith(c)){m=!0;break}m||s.add(t)}let b=0,x=``,S=0,C=setInterval(()=>{(b>0||E>0)&&console.log(`${c} [activity] bypass=${E} asyncHooks=${S} last="${x}"`)},5e3),w=t.onExit;t.onExit=()=>{clearInterval(C);let e=[];for(let[t,n]of a)n.length>0&&!t.startsWith(`/usr/`)&&!t.startsWith(`/etc/`)&&e.push(`${t}(${n.length}B)`);console.log(`${c} [onExit] streams: opens=${h.opens} writes=${h.writes} bytes=${h.bytes}; mmaps=${h.mmaps}`),console.log(`${c} [onExit] non-/usr fileData entries (${e.length}): ${e.slice(0,30).join(`, `)}${e.length>30?`, ...`:``}`),w?.()};let T=(e,t)=>{b++,x=`${e}: ${t}`,(b<=100||b%100==0)&&console.log(`${c} [hook #${b}] ${e}: ${t} (bypass=${E} async=${S})`)},E=0;return t.isCachedSync=e=>{let t=l(_(e));if(d(t))return!1;if(f(t)||u(t)||t===`/`||a.has(t)||s.has(t))return E++,!0;let r=p(t,i),o=n.statSync(r);if(o!==null){if(o.type===`file`){let e=n.readFileSync(r);return e?(a.set(t,e),E++,!0):!1}return E++,!0}let c=t+`/`;for(let e of a.keys())if(e.startsWith(c))return E++,!0;return s.add(t),E++,!0},t.onPreOpen=async e=>{T(`open`,e),S++,await v(e)},t.onPreStat=async e=>{T(`stat`,e),S++,await y(e)},t.onPreAccess=async e=>{T(`access`,e),S++,await y(e)},{fileData:a,protectedPaths:o}}let g=`[Emception:Kernel]`;function _(e){return`${(performance.now()-e).toFixed(1)}ms`}function v(e){return e<1024?`${e}B`:e<1048576?`${(e/1024).toFixed(1)}KB`:`${(e/1048576).toFixed(1)}MB`}var y=class extends Error{code;constructor(e){super(`WASI proc_exit(${e})`),this.code=e}};let b={clang:{modulePath:`/usr/lib/clang.wasm`},"clang++":{modulePath:`/usr/lib/clang.wasm`},lld:{modulePath:`/usr/lib/lld.wasm`},"wasm-ld":{modulePath:`/usr/lib/lld.wasm`},"llvm-nm":{modulePath:`/usr/lib/llvm-nm.wasm`},"llvm-ar":{modulePath:`/usr/lib/llvm-ar.wasm`},"llvm-objcopy":{modulePath:`/usr/lib/llvm-objcopy.wasm`},llc:{modulePath:`/usr/lib/llc.wasm`},"wasm-opt":{modulePath:`/usr/lib/wasm-opt.wasm`},"wasm-as":{modulePath:`/usr/lib/wasm-as.wasm`},"wasm-ctor-eval":{modulePath:`/usr/lib/wasm-ctor-eval.wasm`},"wasm-emscripten-finalize":{modulePath:`/usr/lib/wasm-emscripten-finalize.wasm`},"wasm-metadce":{modulePath:`/usr/lib/wasm-metadce.wasm`},ninja:{modulePath:`/usr/lib/ninja.wasm`},cmake:{modulePath:`/usr/lib/cmake.wasm`,env:{CMAKE_ROOT:`/usr/share/cmake-4.3`,CC:`/usr/bin/clang`,CXX:`/usr/bin/clang++`}},curl:{modulePath:`/usr/lib/curl.wasm`}},x=/* @__PURE__ */ new Set([`llvm-objcopy`,`llvm-strip`,`wasm-opt`,`wasm-metadce`,`wasm-ctor-eval`,`wasm-emscripten-finalize`]),S=`4.3.1`,C=`set(CMAKE_HOST_SYSTEM "Generic-1")
set(CMAKE_HOST_SYSTEM_NAME "Generic")
set(CMAKE_HOST_SYSTEM_VERSION "1")
set(CMAKE_HOST_SYSTEM_PROCESSOR "wasm32")

set(CMAKE_SYSTEM "Generic-1")
set(CMAKE_SYSTEM_NAME "Generic")
set(CMAKE_SYSTEM_VERSION "1")
set(CMAKE_SYSTEM_PROCESSOR "wasm32")

set(CMAKE_CROSSCOMPILING "TRUE")

set(CMAKE_SYSTEM_LOADED 1)
`,w=`set(CMAKE_CXX_COMPILER "/usr/bin/clang++")
set(CMAKE_CXX_COMPILER_ARG1 "")
set(CMAKE_CXX_COMPILER_ID "Clang")
set(CMAKE_CXX_COMPILER_VERSION "20.0.0")
set(CMAKE_CXX_COMPILER_VERSION_INTERNAL "")
set(CMAKE_CXX_COMPILER_WRAPPER "")
set(CMAKE_CXX_STANDARD_COMPUTED_DEFAULT "17")
set(CMAKE_CXX_EXTENSIONS_COMPUTED_DEFAULT "ON")
set(CMAKE_CXX_STANDARD_LATEST "26")
set(CMAKE_CXX_COMPILE_FEATURES "cxx_std_98;cxx_std_11;cxx_std_14;cxx_std_17;cxx_std_20;cxx_std_23;cxx_std_26")
set(CMAKE_CXX98_COMPILE_FEATURES "cxx_std_98")
set(CMAKE_CXX11_COMPILE_FEATURES "cxx_std_11")
set(CMAKE_CXX14_COMPILE_FEATURES "cxx_std_14")
set(CMAKE_CXX17_COMPILE_FEATURES "cxx_std_17")
set(CMAKE_CXX20_COMPILE_FEATURES "cxx_std_20")
set(CMAKE_CXX23_COMPILE_FEATURES "cxx_std_23")
set(CMAKE_CXX26_COMPILE_FEATURES "cxx_std_26")

set(CMAKE_CXX_PLATFORM_ID "")
set(CMAKE_CXX_SIMULATE_ID "")
set(CMAKE_CXX_COMPILER_FRONTEND_VARIANT "GNU")
set(CMAKE_CXX_COMPILER_APPLE_SYSROOT "")
set(CMAKE_CXX_SIMULATE_VERSION "")
set(CMAKE_CXX_COMPILER_ARCHITECTURE_ID "")

set(CMAKE_AR "/usr/bin/llvm-ar")
set(CMAKE_CXX_COMPILER_AR "")
set(CMAKE_RANLIB "/usr/bin/llvm-ar")
set(CMAKE_CXX_COMPILER_RANLIB "")
set(CMAKE_LINKER "/usr/bin/wasm-ld")
set(CMAKE_LINKER_LINK "")
set(CMAKE_LINKER_LLD "")
set(CMAKE_CXX_COMPILER_LINKER "")
set(CMAKE_CXX_COMPILER_LINKER_ID "")
set(CMAKE_CXX_COMPILER_LINKER_VERSION )
set(CMAKE_CXX_COMPILER_LINKER_FRONTEND_VARIANT )
set(CMAKE_MT "")
set(CMAKE_TAPI "")
set(CMAKE_COMPILER_IS_GNUCXX )
set(CMAKE_CXX_COMPILER_LOADED 1)
set(CMAKE_CXX_COMPILER_WORKS TRUE)
set(CMAKE_CXX_ABI_COMPILED TRUE)

set(CMAKE_CXX_COMPILER_ENV_VAR "CXX")

set(CMAKE_CXX_COMPILER_ID_RUN 1)
set(CMAKE_CXX_SOURCE_FILE_EXTENSIONS C;M;c++;cc;cpp;cxx;m;mm;mpp;CPP;ixx;cppm;ccm;cxxm;c++m)
set(CMAKE_CXX_IGNORE_EXTENSIONS inl;h;hpp;HPP;H;o;O;obj;OBJ;def;DEF;rc;RC)

set(CMAKE_CXX_LINKER_PREFERENCE 30)
set(CMAKE_CXX_LINKER_PREFERENCE_PROPAGATES 1)
set(CMAKE_CXX_LINKER_DEPFILE_SUPPORTED )
set(CMAKE_LINKER_PUSHPOP_STATE_SUPPORTED )
set(CMAKE_CXX_LINKER_PUSHPOP_STATE_SUPPORTED )

# Compiler ABI information.
set(CMAKE_CXX_SIZEOF_DATA_PTR "4")
set(CMAKE_CXX_COMPILER_ABI "")
set(CMAKE_CXX_BYTE_ORDER "LITTLE_ENDIAN")
set(CMAKE_CXX_LIBRARY_ARCHITECTURE "")

if(CMAKE_CXX_SIZEOF_DATA_PTR)
  set(CMAKE_SIZEOF_VOID_P "\${CMAKE_CXX_SIZEOF_DATA_PTR}")
endif()

set(CMAKE_CXX_CL_SHOWINCLUDES_PREFIX "")

set(CMAKE_CXX_IMPLICIT_INCLUDE_DIRECTORIES "")
set(CMAKE_CXX_IMPLICIT_LINK_LIBRARIES "")
set(CMAKE_CXX_IMPLICIT_LINK_DIRECTORIES "")
set(CMAKE_CXX_IMPLICIT_LINK_FRAMEWORK_DIRECTORIES "")
set(CMAKE_CXX_COMPILER_CLANG_RESOURCE_DIR "")

set(CMAKE_CXX_COMPILER_IMPORT_STD "")
set(CMAKE_CXX_COMPILER_IMPORT_STD_ERROR_MESSAGE  "")
set(CMAKE_CXX_STDLIB_MODULES_JSON "")
`,T=`set(CMAKE_C_COMPILER "/usr/bin/clang")
set(CMAKE_C_COMPILER_ARG1 "")
set(CMAKE_C_COMPILER_ID "Clang")
set(CMAKE_C_COMPILER_VERSION "20.0.0")
set(CMAKE_C_COMPILER_VERSION_INTERNAL "")
set(CMAKE_C_COMPILER_WRAPPER "")
set(CMAKE_C_STANDARD_COMPUTED_DEFAULT "17")
set(CMAKE_C_EXTENSIONS_COMPUTED_DEFAULT "ON")
set(CMAKE_C_STANDARD_LATEST "23")
set(CMAKE_C_COMPILE_FEATURES "c_std_90;c_std_99;c_std_11;c_std_17;c_std_23")
set(CMAKE_C90_COMPILE_FEATURES "c_std_90")
set(CMAKE_C99_COMPILE_FEATURES "c_std_99")
set(CMAKE_C11_COMPILE_FEATURES "c_std_11")
set(CMAKE_C17_COMPILE_FEATURES "c_std_17")
set(CMAKE_C23_COMPILE_FEATURES "c_std_23")

set(CMAKE_C_PLATFORM_ID "")
set(CMAKE_C_SIMULATE_ID "")
set(CMAKE_C_COMPILER_FRONTEND_VARIANT "GNU")
set(CMAKE_C_COMPILER_APPLE_SYSROOT "")
set(CMAKE_C_SIMULATE_VERSION "")
set(CMAKE_C_COMPILER_ARCHITECTURE_ID "")

set(CMAKE_AR "/usr/bin/llvm-ar")
set(CMAKE_C_COMPILER_AR "")
set(CMAKE_RANLIB "/usr/bin/llvm-ar")
set(CMAKE_C_COMPILER_RANLIB "")
set(CMAKE_LINKER "/usr/bin/wasm-ld")
set(CMAKE_LINKER_LINK "")
set(CMAKE_LINKER_LLD "")
set(CMAKE_C_COMPILER_LINKER "")
set(CMAKE_C_COMPILER_LINKER_ID "")
set(CMAKE_C_COMPILER_LINKER_VERSION )
set(CMAKE_C_COMPILER_LINKER_FRONTEND_VARIANT )
set(CMAKE_MT "")
set(CMAKE_TAPI "")
set(CMAKE_COMPILER_IS_GNUCC )
set(CMAKE_C_COMPILER_LOADED 1)
set(CMAKE_C_COMPILER_WORKS TRUE)
set(CMAKE_C_ABI_COMPILED TRUE)

set(CMAKE_C_COMPILER_ENV_VAR "CC")

set(CMAKE_C_COMPILER_ID_RUN 1)
set(CMAKE_C_SOURCE_FILE_EXTENSIONS c;m)
set(CMAKE_C_IGNORE_EXTENSIONS h;H;o;O;obj;OBJ;def;DEF;rc;RC)
set(CMAKE_C_LINKER_PREFERENCE 10)
set(CMAKE_C_LINKER_DEPFILE_SUPPORTED )
set(CMAKE_LINKER_PUSHPOP_STATE_SUPPORTED )
set(CMAKE_C_LINKER_PUSHPOP_STATE_SUPPORTED )

# Compiler ABI information.
set(CMAKE_C_SIZEOF_DATA_PTR "4")
set(CMAKE_C_COMPILER_ABI "")
set(CMAKE_C_BYTE_ORDER "LITTLE_ENDIAN")
set(CMAKE_C_LIBRARY_ARCHITECTURE "")

if(CMAKE_C_SIZEOF_DATA_PTR)
  set(CMAKE_SIZEOF_VOID_P "\${CMAKE_C_SIZEOF_DATA_PTR}")
endif()

set(CMAKE_C_CL_SHOWINCLUDES_PREFIX "")

set(CMAKE_C_IMPLICIT_INCLUDE_DIRECTORIES "")
set(CMAKE_C_IMPLICIT_LINK_LIBRARIES "")
set(CMAKE_C_IMPLICIT_LINK_DIRECTORIES "")
set(CMAKE_C_IMPLICIT_LINK_FRAMEWORK_DIRECTORIES "")
`;var E=class{vfs;versions;constructor(e,t={pythonMajorMinor:`3.13`,pythonMajorMinorCompact:`313`}){this.vfs=e,this.versions=t}getOutputPathFromArgv(e,t){let n=e.lastIndexOf(`-o`);if(n<0||n+1>=e.length)return null;let r=e[n+1];return r?r.startsWith(`/`)?r:`${(t&&t.startsWith(`/`)?t:`/home/user`).replace(/\/$/,``)}/${r}`:null}escapeRegExp(e){return e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)}tryReadProcessFile(e,t,n){let r=t=>{try{let n=e.readFile(t);return n&&n.length>0?n:null}catch{return null}},i=e=>{let t=n?.get(e)??null;return t&&t.length>0?t:null},a=r(t)??i(t);if(a)return a;if(!n)return null;let o=t.lastIndexOf(`/`),s=o>=0?o===0?`/`:t.slice(0,o):`/`,c=o>=0?t.slice(o+1):t,l=c.lastIndexOf(`.`),u=l>0?c.slice(0,l):c,d=l>0?c.slice(l):``,f=s===`/`?`/`:`${s}/`,p=RegExp(`^(?:${this.escapeRegExp(c)}\\.tmp|${this.escapeRegExp(u)}-[0-9a-f]+${this.escapeRegExp(d)}\\.tmp)$`,`i`),m=/* @__PURE__ */ new Set;m.add(`${t}.tmp`);for(let e of n.keys()){if(!e.startsWith(f))continue;let t=e.slice(f.length);t.includes(`/`)||p.test(t)&&m.add(e)}try{let t=e.readdir(s).filter(e=>e!==`.`&&e!==`..`);for(let e of t)p.test(e)&&m.add(`${f}${e}`.replace(/^\/\//,`/`))}catch{}let h=null,_=null;for(let e of m){let t=r(e)??i(e);t&&(!h||t.length>h.length)&&(h=t,_=e)}return h&&_&&console.warn(`${g}   Falling back to temp output artifact: ${_} → ${t} (${h.length}B)`),h}async run(e,t,n={}){let r=performance.now();console.log(`${g} ===== RUN: ${e} =====`),console.log(`${g}   argv: [${t.map(e=>`"${e}"`).join(`, `)}]`);let i=e.includes(`/`)&&e.split(`/`).pop()||e;if(i===`node`)return console.log(`${g}   Dispatching to runJavaScript (node emulation)`),this.runJavaScript(t,n);if(i===`wasi-run`)return console.log(`${g}   Dispatching to runWasi (WASI runtime)`),this.runWasi(t,n);if(i===`ninja`){let e=n.isInfoQuery||t.some(e=>e===`--version`||e===`-v`),r=t.some(e=>e===`-t`);if(!e&&!r)return console.log(`${g}   Dispatching to ninjaBuildBypass (JS-side build.ninja executor)`),this.ninjaBuildBypass(t,n)}if(i===`emcc`||i===`em++`){let n=`/usr/lib/emscripten/emcc.py`;t=t.length>0?[t[0],n,...t.slice(1)]:[e,n],console.log(`${g}   Injected Python script: ${n}`)}if(i===`wasm-ld`||i===`lld`){t=t.map(e=>e.replace(`/usr/lib/emscripten/cache/sysroot/lib`,`/usr/lib/emscripten/cache-lib`).replace(`/home/user/.emscripten_cache/sysroot/lib`,`/usr/lib/emscripten/cache-lib`));let e=t.some(e=>e.endsWith(`/crt1.o`));t=t.filter(e=>!e.endsWith(`/crt1.o`)),e&&!t.some(e=>e.startsWith(`--entry=`)||e===`--entry`||e===`--no-entry`)&&t.push(`--entry=main`)}if(i===`cmake`){let e=[[`CMAKE_SYSTEM_NAME`,`Generic`],[`CMAKE_MAKE_PROGRAM`,`/usr/bin/ninja`],[`CMAKE_C_COMPILER`,`/usr/bin/clang`],[`CMAKE_CXX_COMPILER`,`/usr/bin/clang++`],[`CMAKE_C_COMPILER_FORCED:BOOL`,`TRUE`],[`CMAKE_CXX_COMPILER_FORCED:BOOL`,`TRUE`],[`CMAKE_C_COMPILER_WORKS:BOOL`,`TRUE`],[`CMAKE_CXX_COMPILER_WORKS:BOOL`,`TRUE`],[`CMAKE_C_COMPILER_ID_RUN:BOOL`,`1`],[`CMAKE_CXX_COMPILER_ID_RUN:BOOL`,`1`],[`CMAKE_C_COMPILER_ID:STRING`,`Clang`],[`CMAKE_CXX_COMPILER_ID:STRING`,`Clang`],[`CMAKE_AR`,`/usr/bin/llvm-ar`],[`CMAKE_RANLIB`,`/usr/bin/llvm-ar`],[`CMAKE_C_FLAGS`,`--target=wasm32-unknown-emscripten --sysroot=/usr -isystem /usr/include/compat`],[`CMAKE_CXX_FLAGS`,`--target=wasm32-unknown-emscripten --sysroot=/usr -isystem /usr/include/compat`],[`CMAKE_C_COMPILER_ENV_VAR:STRING`,`CC`],[`CMAKE_CXX_COMPILER_ENV_VAR:STRING`,`CXX`]],n=[];for(let[r,i]of e){let e=r.replace(/:.*$/,``);t.some(t=>t.match(/^-D([^:=]+)/)?.[1]===e)||n.push(`-D${r}=${i}`)}n.length>0&&(t=[...t,...n],console.log(`${g}   Injected ${n.length} cmake flags`))}let a;try{a=this.resolveToolDescriptor(e)}catch{let e=`${i}: command not found`;return console.warn(`${g}   ${e}`),n.onStderr?.(e),{exitCode:127,stdout:``,stderr:e}}if(console.log(`${g}   Descriptor: module=${a.modulePath}`),!await this.vfs.fetchFile(a.modulePath)){if(x.has(i))return console.log(`${g}   [SKIP] Optional tool "${i}" — WASM module not found, returning no-op (exit 0)`),console.log(`${g} ===== RUN COMPLETE: ${e} — exitCode=0 (skipped), total=${_(r)} =====`),{exitCode:0,stdout:``,stderr:``};let t=`${i}: tool not available (WASM module not found at ${a.modulePath}). Build it first with: npm run build:${i}`;return console.warn(`${g}   ${t}`),n.onStderr?.(t),{exitCode:127,stdout:``,stderr:t}}if(i===`emcc`||i===`em++`){let e=t.some(e=>/^-g[1-9]?$/.test(e)||e===`-O0`),n=t.some(e=>/^-fsanitize=/.test(e)),r=[];e&&r.push(this.vfs.preloadBundle(`cache-debug`).catch(()=>{})),n&&r.push(this.vfs.preloadBundle(`cache-sanitizers`).catch(()=>{})),r.length>0&&(console.log(`${g}   P3 lazy-preload: debug=${e} sanitizers=${n}`),Promise.all(r))}let o=await this.spawnProcess(a,t,n,i);return console.log(`${g} ===== RUN COMPLETE: ${e} — exitCode=${o.exitCode}, total=${_(r)} =====`),o}async ninjaBuildBypass(e,t){let n=performance.now(),r=`.`,i=e.indexOf(`-C`);i>=0&&i+1<e.length&&(r=e[i+1]);let a=`${r}/build.ninja`;console.log(`${g}   [ninja-bypass] Reading ${a}...`);let o=await this.vfs.fetchFile(a);if(!o){let e=`ninja: error: loading '${a}'.`;return console.error(`${g}   [ninja-bypass] ${e}`),t.onStderr?.(e),{exitCode:1,stdout:``,stderr:e}}let s=new TextDecoder().decode(o),c=await this.resolveNinjaIncludes(s,r),l=this.parseBuildNinja(c);if(console.log(`${g}   [ninja-bypass] Parsed ${l.length} build command(s)`),l.length===0){let e=`ninja: no work to do.`;return console.log(`${g}   [ninja-bypass] ${e}`),t.onStdout?.(e),{exitCode:0,stdout:e,stderr:``}}let u=performance.now(),d=l.join(` `),f=/\s-g[1-9]?\s|\s-O0\s/.test(d),p=/-fsanitize=/.test(d);try{await Promise.all([this.vfs.preloadBundle(`clang`),this.vfs.preloadBundle(`lld`),this.vfs.preloadBundle(`usr-include`),this.vfs.preloadBundle(`sdl3`),this.vfs.preloadBundle(`cache-core`),this.vfs.preloadBundle(`python-runtime`),this.vfs.preloadBundle(`emscripten-core`),...f?[this.vfs.preloadBundle(`cache-debug`)]:[],...p?[this.vfs.preloadBundle(`cache-sanitizers`)]:[]]),console.log(`${g}   [ninja-bypass] Preloaded compilation bundles in ${_(u)} (debug=${f} sanitizers=${p})`)}catch(e){console.warn(`${g}   [ninja-bypass] ⚠️ Bundle preload warning:`,e)}let m=[],h=[];for(let e=0;e<l.length;e++){let n=l[e],i=`[${e+1}/${l.length}]`,a=n.replace(/^:\s*&&\s*/,``).replace(/\s*&&\s*:$/,``).trim();if(!a||a===`:`)continue;let o=a.length>120?a.slice(0,117)+`...`:a;console.log(`${g}   [ninja-bypass] ${i} ${o}`),t.onStdout?.(`${i} ${o}`);let s=this.parseCommand(a);if(s.length===0)continue;let c=s[0].split(`/`).pop()??``;if((c===`clang`||c===`clang++`)&&!s.includes(`-c`)){s=this.transformLinkToWasmLd(s);let e=s.join(` `);console.log(`${g}   [ninja-bypass] ${i} (link rewritten) ${e.length>120?e.slice(0,117)+`...`:e}`)}let u=await this.run(s[0],s,{cwd:r,onStdout:e=>{m.push(e),t.onStdout?.(e)},onStderr:e=>{h.push(e),t.onStderr?.(e)}});if(u.exitCode!==0)return console.error(`${g}   [ninja-bypass] ${i} FAILED (exit ${u.exitCode})`),{exitCode:u.exitCode,stdout:m.join(`
`),stderr:h.join(`
`)}}let v=((performance.now()-n)/1e3).toFixed(2);return console.log(`${g}   [ninja-bypass] Build complete in ${v}s`),{exitCode:0,stdout:m.join(`
`),stderr:h.join(`
`)}}transformLinkToWasmLd(e){let t=[],n=`a.out`,r=[];for(let i=1;i<e.length;i++){let a=e[i];a===`-o`&&i+1<e.length?(n=e[i+1],i++):a.startsWith(`--target=`)||a.startsWith(`--sysroot=`)||a.startsWith(`-std=`)||(a===`--target`||a===`--sysroot`||a===`-isystem`?i++:a.startsWith(`-isystem`)||(a.endsWith(`.obj`)||a.endsWith(`.o`)||a.endsWith(`.a`)?t.push(a):(a.startsWith(`-L`)||a.startsWith(`-l`)||a.startsWith(`-Wl,`))&&r.push(a)))}return[`/usr/bin/wasm-ld`,...t,`-o`,n,`-L/usr/lib/emscripten/cache-lib/wasm32-emscripten`,`-lc++-noexcept`,`-lc++abi-noexcept`,`-lc`,`-ldlmalloc`,`-lcompiler_rt`,`--entry=main`,`--export=__wasm_call_ctors`,`--allow-undefined`,...r]}async resolveNinjaIncludes(e,t){let n=e.split(`
`),r=[];for(let e of n){let n=e.trim();if(n.startsWith(`include `)||n.startsWith(`subninja `)){let e=n.startsWith(`include`)?`include`:`subninja`,i=n.slice(e.length+1).trim(),a=i.startsWith(`/`)?i:`${t}/${i}`,o=await this.vfs.fetchFile(a);if(o){let n=new TextDecoder().decode(o);console.log(`${g}   [ninja-bypass] Resolved ${e} ${i} (${o.length}B)`);let a=await this.resolveNinjaIncludes(n,t);r.push(a)}else console.warn(`${g}   [ninja-bypass] ⚠️ ${e} ${i}: file not found`)}else r.push(e)}return r.join(`
`)}parseBuildNinja(e){let t=/* @__PURE__ */ new Map,n=/* @__PURE__ */ new Map,r=[],i=e.split(`
`),a=0,o=null,s=/* @__PURE__ */ new Map,c=null;for(;a<i.length;){let e=i[a],l=e.trimEnd();for(;l.endsWith(`$`)&&a+1<i.length;)a++,l=l.slice(0,-1)+i[a].trimEnd();if(l.trim()===``||l.trim().startsWith(`#`))a++;else if(e.startsWith(`  `)||e.startsWith(`	`)){let e=l.trim(),t=e.indexOf(` = `);if(t>0){let n=e.slice(0,t).trim(),r=e.slice(t+3);o?s.set(n,r):c&&c.vars.set(n,r)}else e.startsWith(`command = `)&&o&&s.set(`command`,e.slice(10));a++}else{if(o){let e=s.get(`command`);e&&t.set(o,e),o=null,s=/* @__PURE__ */ new Map}if(c&&=(r.push(c),null),l.startsWith(`rule `))o=l.slice(5).trim(),s=/* @__PURE__ */ new Map;else if(l.startsWith(`build `)){let e=l.slice(6),t=e.indexOf(`: `);if(t<0){a++;continue}let n=e.slice(0,t).trim(),r=e.slice(t+2).trim().split(/\s+/),i=r[0]||``,o=[],s=[],u=!1;for(let e=1;e<r.length;e++)r[e]===`|`||r[e]===`||`?u=!0:(u?s:o).push(r[e]);if(i===`phony`||i===`RERUN_CMAKE`||i===`CLEAN`||i===`HELP`||i===`CUSTOM_COMMAND`){a++;continue}c={outputs:n.split(/\s+/).filter(Boolean),rule:i,inputs:o,orderOnly:s,vars:/* @__PURE__ */ new Map}}else if(l.includes(` = `)&&!l.startsWith(` `)){let e=l.indexOf(` = `),t=l.slice(0,e).trim(),r=l.slice(e+3);n.set(t,r)}else l.startsWith(`default `)||l.startsWith(`pool `)||l.startsWith(`include `)||l.startsWith(`subninja `);a++}}if(o){let e=s.get(`command`);e&&t.set(o,e)}c&&r.push(c);let l=/* @__PURE__ */ new Map;for(let e=0;e<r.length;e++)for(let t of r[e].outputs)l.set(t,e);let u=/* @__PURE__ */ new Set,d=[],f=e=>{if(u.has(e))return;u.add(e);let t=r[e];for(let e of t.inputs){let t=l.get(e);t!==void 0&&f(t)}d.push(e)};for(let e=0;e<r.length;e++)f(e);let p=[];for(let e of d){let i=r[e],a=t.get(i.rule);if(!a){console.warn(`${g}   [ninja-bypass] No rule found for "${i.rule}" — skipping`);continue}let o=new Map(n);for(let[e,t]of i.vars)o.set(e,t);o.set(`in`,i.inputs.join(` `)),o.set(`in_newline`,i.inputs.join(`
`)),o.set(`out`,i.outputs.join(` `));let s=a;s=s.replace(/\$\{([^}]+)\}|\$([a-zA-Z_][a-zA-Z0-9_]*)/g,(e,t,n)=>{let r=t||n;return o.get(r)??``}),s=s.replace(/\$\n\s*/g,``),p.push(s)}return p}async system(e,t){let n=this.parseCommand(e);return n.length===0?0:(await this.run(n[0],n,{cwd:t})).exitCode}async getFile(e){return this.vfs.fetchFile(e)}async listDir(e){try{return await this.vfs.overlay.readdir(e)}catch{return[]}}async spawnProcess(e,t,n,r){let a=performance.now(),o=[],s=[],c=performance.now();console.log(`${g}   Step 1/4: Loading module factory for ${e.modulePath}...`);let l=await this.loadModuleFactory(e.modulePath);console.log(`${g}   Step 1/4 done: factory loaded in ${_(c)}`);let u=e.modulePath.includes(`python`),d=!!n.stdin,f={PYTHONHOME:`/usr`,PYTHONPATH:`/usr/lib/python${this.versions.pythonMajorMinor}:/usr/lib/emscripten`,PATH:`/usr/bin`,HOME:`/home/user`,TMPDIR:`/tmp`,EM_CONFIG:`/etc/emscripten.config`,PYTHONDONTWRITEBYTECODE:`1`,PYTHONUNBUFFERED:`1`,...u?{EMCC_SKIP_SANITY_CHECK:`1`}:{},...d?{_EMCEPTION_INTERACTIVE:`1`}:{},...e.env||{},...n.env||{}},p=this.vfs,m,h=performance.now();console.log(`${g}   Step 2/4: Instantiating isolated WASM process...`);let v=t[0]||`tool`,y={noInitialRun:!0,noExitRuntime:!1,thisProgram:v.startsWith(`/`)?v:`/usr/bin/${v}`,ENV:f,onAbort:e=>{console.error(`${g} ⚠️ onAbort called with:`,e)},print:e=>{o.push(e),u&&console.log(`${g}   [print] ${e}`),n.onStdout?.(e)},printErr:e=>{s.push(e),console.error(`${g}   [printErr] ${e}`),n.onStderr?.(e)},stdin:n.stdin?(()=>{let e=!1;return()=>{if(m?.(),e)return e=!1,null;let t=n.stdin();return t===10&&(e=!0),t}})():()=>null,locateFile:t=>{if(t.endsWith(`.wasm`)){let t=p.getUrl(e.modulePath);if(t)return t.startsWith(`blob:`)?t:t.replace(/\.(br|gz)$/,``)}return t},arguments:t.slice(1)},b=null;y.systemCallbackSync=e=>{if(e===`__dispatch_subprocess`&&b)try{let e=String(b.FS.readFile(`/tmp/.subprocess_request`,{encoding:`utf8`})),t=JSON.parse(e),n=this.parseCommand(t.cmd);if(n.length===0)return b.FS.writeFile(`/tmp/.subprocess_stdout`,``),b.FS.writeFile(`/tmp/.subprocess_stderr`,``),0;let r=n[0].split(`/`).pop()??``,i=n.includes(`--version`)||n.includes(`-v`);if(r===`ninja`&&i)return console.log(`${g}   [subprocess] Sync fast-path: ninja --version → 1.12.1`),b.FS.writeFile(`/tmp/.subprocess_stdout`,`1.12.1
`),b.FS.writeFile(`/tmp/.subprocess_stderr`,``),0;if(r===`ninja`&&n.includes(`-t`)&&n.includes(`restat`))return console.log(`${g}   [subprocess] Sync fast-path: ninja -t restat → skip (non-critical)`),b.FS.writeFile(`/tmp/.subprocess_stdout`,``),b.FS.writeFile(`/tmp/.subprocess_stderr`,``),0;if(x.has(r)&&i)return console.log(`${g}   [subprocess] Sync fast-path: ${r} --version → skip (optional tool)`),b.FS.writeFile(`/tmp/.subprocess_stdout`,``),b.FS.writeFile(`/tmp/.subprocess_stderr`,``),0}catch{}},y.systemCallback=async e=>{if(e===`__dispatch_subprocess`&&b)try{let e=String(b.FS.readFile(`/tmp/.subprocess_request`,{encoding:`utf8`})),t=JSON.parse(e);console.log(`${g}   [subprocess] Dispatching: ${t.cmd.slice(0,120)}...`);let r=this.parseCommand(t.cmd);if(r.length===0)return b.FS.writeFile(`/tmp/.subprocess_stdout`,``),b.FS.writeFile(`/tmp/.subprocess_stderr`,``),0;let i=r[0].split(`/`).pop()??r[0],a=r.includes(`--version`)||r.includes(`-v`),o=[],s=[],c=await this.run(r[0],r,{cwd:t.cwd||n.cwd,onStdout:e=>o.push(e),onStderr:e=>s.push(e),isInfoQuery:a}),l=i===`ninja`&&a,u=c.exitCode;if(l){let e=o.join(`
`).trim();if(!e||u!==0){o.length=0,o.push(`1.12.1
`),u=0;let t=`${g}   [subprocess] ninja --version probe was unusable (exit=${c.exitCode}, stdout="${e}"); using fallback version 1.12.1`;console.warn(t),n.onStderr?.(t)}}if(b.FS.writeFile(`/tmp/.subprocess_stdout`,o.join(`
`)),b.FS.writeFile(`/tmp/.subprocess_stderr`,s.join(`
`)),console.log(`${g}   [subprocess] Done: exitCode=${c.exitCode}`),s.length>0)for(let e of s)console.error(`${g}   [subprocess] stderr: ${e}`);u!==0&&x.has(i)&&(console.log(`${g}   [subprocess] Optional tool "${i}" failed (exit ${u}) — treating as non-fatal`),u=0,b.FS.writeFile(`/tmp/.subprocess_stderr`,``));let d=u<<8;return console.log(`${g}   [subprocess] Returning wait-status ${d} to parent WASM via Asyncify`),d}catch(e){let t=e instanceof Error?e.message:String(e);return console.error(`${g}   [subprocess] Error: ${t}`),b&&(b.FS.writeFile(`/tmp/.subprocess_stdout`,``),b.FS.writeFile(`/tmp/.subprocess_stderr`,t)),256}if(e===`__dispatch_curl`&&b)try{let e=String(b.FS.readFile(`/tmp/.curl_request`,{encoding:`utf8`})).split(`
`).filter(e=>e.length>0);if(e.length===0)return 256;let t=e[0].indexOf(` `),n=t>0?e[0].slice(0,t):`GET`,r=t>0?e[0].slice(t+1):e[0],i=new Headers,a=!1,o=0;for(let t=1;t<e.length;t++){let n=e[t].indexOf(`:`);if(n<=0)continue;let r=e[t].slice(0,n).trim(),s=e[t].slice(n+1).trim();r===`X-Curl-Follow`?a=s===`1`:r===`X-Curl-Timeout`?o=parseInt(s,10)*1e3:i.set(r,s)}let s;try{s=b.FS.readFile(`/tmp/.curl_request_body`),s.length===0&&(s=void 0)}catch{s=void 0}console.log(`${g}   [curl] ${n} ${r.slice(0,120)}...`);let c={method:n,headers:i,redirect:a?`follow`:`manual`};s&&n!==`GET`&&n!==`HEAD`&&(c.body=s);let l;if(o>0){let e=new AbortController,t=setTimeout(()=>e.abort(),o);c.signal=e.signal;try{l=await fetch(r,c)}finally{clearTimeout(t)}}else l=await fetch(r,c);let u=[String(l.status)];l.headers.forEach((e,t)=>{u.push(`${t}: ${e}`)}),b.FS.writeFile(`/tmp/.curl_response`,u.join(`
`)+`
`);let d=new Uint8Array(await l.arrayBuffer());return b.FS.writeFile(`/tmp/.curl_response_body`,d),console.log(`${g}   [curl] Done: status=${l.status} body=${d.length}B`),0}catch(e){let t=e instanceof Error?e.message:String(e);return console.error(`${g}   [curl] Error: ${t}`),b&&(b.FS.writeFile(`/tmp/.curl_response`,`0
`),b.FS.writeFile(`/tmp/.curl_response_body`,/* @__PURE__ */ new Uint8Array)),256}return console.warn(`${g}   [systemCallback] Unknown command: "${e.slice(0,120)}" — returning ENOSYS (-52)`),-52};let E;try{E=await l(y),b=E}catch(t){let n=t instanceof Error?t.message:String(t);return console.error(`${g} ❌ Failed to instantiate WASM module ${e.modulePath}:`,n),{exitCode:1,stdout:o.join(`
`),stderr:`Failed to instantiate ${e.modulePath}: ${n}`}}if(console.log(`${g}   Step 2/4 done: process instantiated in ${_(h)}`),(r===`clang`||r===`wasm-ld`||r===`lld`)&&typeof E.callMain==`function`){let e=String(E.callMain);console.log(`${g}   callMain patch probe: hasWhenDone=${e.includes(`Asyncify.whenDone`)} hasCurrData=${e.includes(`Asyncify.currData`)} head=${JSON.stringify(e.slice(0,220))}`)}if(!E.FS)return console.warn(`${g}   ⚠️ No FS on instance — stub module, returning no-op (exit 0)`),console.log(`${g}   Process complete (no-op stub, total spawn: ${_(a)})`),{exitCode:0,stdout:o.join(`
`),stderr:s.join(`
`)};let D=performance.now();console.log(`${g}   Step 3/4: Mounting VFSFS + Asyncify hooks...`),y.__modulePath=e.modulePath;let{fileData:O,protectedPaths:k}=this.setupProcessFS(E,y,n);if(d){try{let e=E.FS.streams;if(e){for(let t of[1,2]){let r=e[t];if(!r?.tty)continue;let i=t===1;r.tty.output=[],r.stream_ops={...r.stream_ops,write:(e,r,a,c)=>{if(!c)return 0;let l=new TextDecoder().decode(r.subarray(a,a+c));return console.log(`${g}   [TTY-fd${t}] write ${c}B: ${JSON.stringify(l.slice(0,120))}`),i?(o.push(l),n.onStdout?.(l)):(s.push(l),n.onStderr?.(l)),c}}}console.log(`${g}   Installed unbuffered TTY output for interactive mode`)}}catch(e){console.warn(`${g}   ⚠️ Failed to install unbuffered TTY:`,e)}m=()=>{}}if(u){try{let e=new TextEncoder().encode(i),t=`/usr/lib/python${this.versions.pythonMajorMinor}`;O.set(`${t}/subprocess.py`,e),console.log(`${g}   Injected subprocess shim`);let n=this.versions.pythonMajorMinor.replace(`.`,``),r=[`subprocess`,`sitecustomize`];for(let e of r){let r=`${t}/__pycache__/${e}.cpython-${n}.pyc`;O.set(r,/* @__PURE__ */ new Uint8Array)}console.log(`${g}   Poisoned ${r.length} __pycache__/*.pyc entries to prevent import bypass`)}catch{console.warn(`${g}   ⚠️ Failed to inject subprocess shim`)}try{O.set(`/usr/lib/python${this.versions.pythonMajorMinor}/sitecustomize.py`,new TextEncoder().encode(`
import sys, io, os, traceback as _tb

_interactive = os.environ.get('_EMCEPTION_INTERACTIVE') == '1'

# Write a marker file so we know sitecustomize.py ran
try:
    with open('/tmp/site_init.ok', 'w') as _f:
        _f.write('sitecustomize loaded\\n')
        _f.write(f'sys.path = {sys.path}\\n')
        _f.write(f'sys.argv = {sys.argv}\\n')
        _f.write(f'interactive = {_interactive}\\n')
        _f.write(f'sys.stdout = {sys.stdout!r}\\n')
        _f.write(f'sys.stderr = {sys.stderr!r}\\n')
        _f.write(f'sys.stdin  = {sys.stdin!r}\\n')
except: pass

if not _interactive:
    class _SafeStderr(io.TextIOBase):
        """File-backed stderr replacement since WASM fd 2 yields EBADF."""
        def write(self, s):
            try:
                with open('/tmp/stderr.log', 'a') as f:
                    f.write(str(s))
            except: pass
            return len(str(s))
        def flush(self): pass
        def writable(self): return True
        @property
        def encoding(self): return 'utf-8'
        @property
        def errors(self): return 'backslashreplace'

    class _SafeStdout(io.TextIOBase):
        """File-backed stdout replacement since WASM fd 1 may be None/invalid."""
        def write(self, s):
            try:
                with open('/tmp/stdout.log', 'a') as f:
                    f.write(str(s))
            except: pass
            return len(str(s))
        def flush(self): pass
        def writable(self): return True
        @property
        def encoding(self): return 'utf-8'
        @property
        def errors(self): return 'backslashreplace'

    if sys.stdout is None:
        sys.stdout = _SafeStdout()
        sys.__stdout__ = sys.stdout

    sys.stderr = _SafeStderr()
    sys.__stderr__ = sys.stderr
else:
    # Interactive mode: Emscripten's TTY is wired to forward output to
    # the browser terminal, but CPython may set sys.stdout/sys.stderr to
    # None when it cannot detect a valid terminal at startup.  Always
    # re-create stdio wrappers around fd 0/1/2 so print()/input() work.
    try:
        sys.stdout = io.TextIOWrapper(
            io.BufferedWriter(io.FileIO(1, 'w', closefd=False)),
            line_buffering=True, write_through=True)
        sys.__stdout__ = sys.stdout
    except Exception as _e:
        with open('/tmp/site_init.ok', 'a') as _f:
            _f.write(f'stdout reconstruction failed: {_e}\\n')
    try:
        sys.stderr = io.TextIOWrapper(
            io.BufferedWriter(io.FileIO(2, 'w', closefd=False)),
            line_buffering=True, write_through=True)
        sys.__stderr__ = sys.stderr
    except Exception as _e:
        with open('/tmp/site_init.ok', 'a') as _f:
            _f.write(f'stderr reconstruction failed: {_e}\\n')
    try:
        sys.stdin = io.TextIOWrapper(
            io.BufferedReader(io.FileIO(0, 'r', closefd=False)))
        sys.__stdin__ = sys.stdin
    except Exception as _e:
        with open('/tmp/site_init.ok', 'a') as _f:
            _f.write(f'stdin reconstruction failed: {_e}\\n')

_orig = sys.excepthook
def _hook(t, v, tb):
    try:
        with open('/tmp/python_error.txt', 'w') as f:
            _tb.print_exception(t, v, tb, file=f)
    except: pass
    try: _orig(t, v, tb)
    except: pass
sys.excepthook = _hook
`)),console.log(`${g}   Injected sitecustomize.py (safe stderr + exception capture)`)}catch{console.warn(`${g}   ⚠️ Failed to inject sitecustomize.py`)}try{let e=`/usr/lib/emscripten/tools/ports/__init__.py`,t=await this.vfs.fetchFile?.(e).catch(()=>null);if(console.log(`${g}   ports/__init__.py fetchFile returned ${t?t.byteLength+` bytes`:`null`}`),t){let n=new TextDecoder().decode(t),r=!1,i=`    """This function only fetches the port and returns True when the port is up to date, False otherwise"""
    # To compute the sha512 hash`;if(n.includes(i)&&(n=n.replace(i,`    """This function only fetches the port and returns True when the port is up to date, False otherwise"""
    return True  # Emception: all ports pre-built in CDN bundles
    # To compute the sha512 hash`),r=!0),r){O.set(e,new TextEncoder().encode(n));let t=`/usr/lib/emscripten/tools/ports/__pycache__/__init__.cpython-${this.versions.pythonMajorMinor.replace(`.`,``)}.pyc`;O.set(t,/* @__PURE__ */ new Uint8Array),console.log(`${g}   Patched ports/__init__.py + poisoned ${t}`)}}}catch(e){console.warn(`${g}   ⚠️ ports/__init__.py patch error: ${e}`)}O.set(`/usr/lib/emscripten/system/bin/sdl-config`,new TextEncoder().encode(`#!/bin/sh
echo "emscripten sdl-config called with $*" >&2
for arg in "$@"; do
  case "$arg" in
    --cflags|--libs)
      echo "-sUSE_SDL"
      ;;
    --version)
      echo "1.3.0"
      ;;
  esac
done
`)),O.set(`/usr/lib/emscripten/system/bin/sdl2-config`,new TextEncoder().encode(`#!/bin/sh
echo "emscripten sdl2-config called with $*" >&2
for arg in "$@"; do
  case "$arg" in
    --cflags|--libs)
      echo "-sUSE_SDL=2"
      ;;
    --version)
      echo "2.0.10"
      ;;
  esac
done
`)),console.log(`${g}   Injected system/bin/sdl-config + sdl2-config`),this.installToolStubs(O)}if(e.modulePath===`/usr/lib/cmake.wasm`&&this.installToolStubs(O),e.modulePath===`/usr/lib/cmake.wasm`){this.preSeedCmakeBuildDir(t,O,k,E,n.onStderr);let e=[];e.push(`[cmake-diag] fileData entries (${O.size}):`);for(let t of O.keys())(t.includes(`CMakeFiles`)||t.includes(`cmake`))&&e.push(`  ${t} (${O.get(t).length}B)`);e.push(`[cmake-diag] protectedPaths (${k.size}): ${[...k].join(`, `)}`);let r=t.filter(e=>e.startsWith(`-D`));e.push(`[cmake-diag] -D flags (${r.length}): ${r.join(` `)}`),e.push(`[cmake-diag] argv: ${t.join(` `)}`);let i=e.join(`
`);console.log(i),n.onStderr?.(i)}if(console.log(`${g}   Step 3/4 done: FS set up in ${_(D)}`),e.modulePath===`/usr/lib/cmake.wasm`){let e=performance.now();try{await Promise.all([this.vfs.preloadBundle(`usr-share`),this.vfs.preloadBundle(`usr-bin`)]),console.log(`${g}   Preloaded usr-share + usr-bin bundles for cmake in ${_(e)}`)}catch(e){console.warn(`${g}   ⚠️ Failed to preload bundles:`,e)}let r=[],i=`/usr/share/cmake-4.3/Modules/CMakeDetermineCXXCompiler.cmake`;try{let e=await this.vfs.fetchFile(i);if(e){let t=new TextDecoder().decode(e).includes(`CMAKE_CXX_COMPILER AND CMAKE_CXX_COMPILER_ID AND CMAKE_CXX_COMPILER_FORCED`);r.push(`[cmake-diag] sysroot ${i}: loaded (${e.length}B), early-return=${t}`),t||r.push(`[cmake-diag] ⚠️ SYSROOT MISSING EARLY-RETURN PATCH! CDN bundle is stale.`)}else r.push(`[cmake-diag] ⚠️ sysroot ${i}: NOT FOUND in VFS`)}catch(e){r.push(`[cmake-diag] ⚠️ sysroot check failed: ${e}`)}if(r.length>0){let e=r.join(`
`);console.log(e),n.onStderr?.(e)}{let e=`${this.extractCmakeBuildDir(t)}/CMakeFiles/${S}`,r=[[`${e}/CMakeSystem.cmake`,C],[`${e}/CMakeCXXCompiler.cmake`,w],[`${e}/CMakeCCompiler.cmake`,T]],i=new TextEncoder,a=[`[cmake-diag] FS verification (pre-callMain):`];for(let[t,n]of r)try{let e=E.FS.stat(t);a.push(`  FS.stat(${t}): OK size=${e.size}`)}catch(r){let o=r instanceof Error?r.message:String(r);a.push(`  FS.stat(${t}): FAIL — ${o}`);try{E.FS.mkdirTree(e)}catch{}try{E.FS.writeFile(t,i.encode(n)),a.push(`    → retry writeFile: OK`)}catch(e){let t=e instanceof Error?e.message:String(e);a.push(`    → retry writeFile: FAIL — ${t}`)}}try{let t=E.FS.readdir(e);a.push(`  readdir(${e}): [${t.join(`, `)}]`)}catch(t){let n=t instanceof Error?t.message:String(t);a.push(`  readdir(${e}): FAIL — ${n}`)}let o=a.join(`
`);console.log(o),n.onStderr?.(o)}{let e=performance.now(),t=[`usr-share`,`usr-bin`],n=[];for(let e of t){let t=this.vfs.getBundleFilePaths(e);for(let e of t)n.push(e)}let r=0;for(let e=0;e<n.length;e+=50){let t=n.slice(e,e+50),i=await Promise.all(t.map(e=>this.vfs.fetchFile(e).catch(()=>null)));for(let e=0;e<t.length;e++)if(i[e])try{E.FS.writeFile(t[e],i[e]),r++}catch{}}console.log(`${g}   Pre-warmed ${r}/${n.length} cmake files into VFSFS in ${_(e)}`)}}if(e.modulePath===`/usr/lib/clang.wasm`){let e=performance.now(),t=(n.hints?.bundlesNeeded??[]).includes(`sdl3`);try{await Promise.all([this.vfs.preloadBundle(`clang-headers`),this.vfs.preloadBundle(`usr-include`),this.vfs.preloadBundle(`sdl3`),this.vfs.preloadBundle(`cache-core`),...t?[this.vfs.preloadBundle(`imgui`).catch(()=>{})]:[]]),console.log(`${g}   Preloaded clang-headers + usr-include + sdl3 + cache-core${t?` + imgui`:``} bundles for clang in ${_(e)}`)}catch(e){console.warn(`${g}   ⚠️ Failed to preload clang bundles:`,e)}let r=performance.now(),i=t?[`clang-headers`,`usr-include`,`sdl3`,`imgui`]:[`clang-headers`,`usr-include`,`sdl3`],a=[];for(let e of i)for(let t of this.vfs.getBundleFilePaths(e))a.push(t);let o=0;for(let e=0;e<a.length;e+=100){let t=a.slice(e,e+100),n=await Promise.all(t.map(e=>this.vfs.fetchFile(e).catch(()=>null)));for(let e=0;e<t.length;e++)if(n[e])try{E.FS.writeFile(t[e],n[e]),o++}catch{}}console.log(`${g}   Pre-warmed ${o}/${a.length} header files for clang in ${_(r)}`)}if(e.modulePath===`/usr/lib/lld.wasm`){let e=performance.now(),r=n.hints?.bundlesNeeded??[],i=[`sdl3`,`raylib`,`allegro`].filter(e=>r.includes(e));try{await Promise.all([this.vfs.preloadBundle(`cache-core`),...i.map(e=>this.vfs.preloadBundle(e))]);let t=[`cache-core`,...i].join(` + `);console.log(`${g}   Preloaded ${t} bundles for lld in ${_(e)}`)}catch(e){console.warn(`${g}   ⚠️ Failed to preload lld bundles:`,e)}let a=performance.now(),o=[];for(let e of[`cache-core`,...i])for(let t of this.vfs.getBundleFilePaths(e))o.push(t);let s=0,c=await Promise.all(o.map(e=>this.vfs.fetchFile(e).catch(()=>null)));for(let e=0;e<o.length;e++)if(c[e])try{E.FS.writeFile(o[e],c[e]),s++}catch{}let l=[`cache-core`,...i].join(`+`);console.log(`${g}   Pre-warmed ${s}/${o.length} library files (${l}) for lld in ${_(a)}`);let u=new Set(o),d=t.filter(e=>e.endsWith(`.a`)&&!u.has(e));if(d.length>0){let e=performance.now(),t=0,n=await Promise.all(d.map(e=>this.vfs.fetchFile(e).catch(()=>null)));for(let e=0;e<d.length;e++)if(n[e])try{E.FS.writeFile(d[e],n[e]),t++}catch{}console.log(`${g}   Pre-warmed ${t}/${d.length} symlink .a paths for lld in ${_(e)}`)}}if(u){let e=performance.now(),t=n.hints?.bundlesNeeded?.includes(`sdl3`)??!1;try{await Promise.all([this.vfs.preloadBundle(`python-runtime`),this.vfs.preloadBundle(`emscripten-core`),...t?[this.vfs.preloadBundle(`sdl3`)]:[]]),console.log(`${g}   Preloaded python-runtime + emscripten-core${t?` + sdl3`:``} bundles in ${_(e)}`)}catch(e){console.warn(`${g}   ⚠️ Failed to preload python bundles:`,e)}let r=performance.now(),i=/* @__PURE__ */ new Set([`subprocess`,`sitecustomize`]),a=[`python-runtime`,`emscripten-core`,`sdl3`],o=[];for(let e of a)for(let t of this.vfs.getBundleFilePaths(e))if(!O.has(t)){if(t.includes(`__pycache__/`)){let e=(t.split(`/`).pop()??``).split(`.`)[0];if(i.has(e))continue}o.push(t)}let s=0;for(let e=0;e<o.length;e+=100){let t=o.slice(e,e+100),n=await Promise.all(t.map(e=>this.vfs.fetchFile(e).catch(()=>null)));for(let e=0;e<t.length;e++)if(n[e])try{E.FS.writeFile(t[e],n[e]),s++}catch{}}console.log(`${g}   Pre-warmed ${s}/${o.length} python files in ${_(r)}`);{let e=this;y.subprocessDispatch=async()=>{if(!b){console.error(`${g}   [dispatch] No instance ref — cannot dispatch subprocess`);return}let t;try{let e=String(b.FS.readFile(`/tmp/.subprocess_request`,{encoding:`utf8`}));t=JSON.parse(e)}catch(e){console.error(`${g}   [dispatch] Failed to read subprocess request: ${e}`),b.FS.writeFile(`/tmp/__dispatch_subprocess__`,`1`),b.FS.writeFile(`/tmp/.subprocess_stdout`,``),b.FS.writeFile(`/tmp/.subprocess_stderr`,`Failed to read subprocess request`);return}console.log(`${g}   [subprocess] Dispatching: ${t.cmd.slice(0,120)}...`);let r=e.parseCommand(t.cmd);if(r.length===0){b.FS.writeFile(`/tmp/__dispatch_subprocess__`,`0`),b.FS.writeFile(`/tmp/.subprocess_stdout`,``),b.FS.writeFile(`/tmp/.subprocess_stderr`,``);return}let i=r[0].split(`/`).pop()??r[0],a=r.includes(`--version`)||r.includes(`-v`);if(i===`ninja`&&a){console.log(`${g}   [subprocess] Fast-path: ninja --version → 1.12.1`),b.FS.writeFile(`/tmp/__dispatch_subprocess__`,`0`),b.FS.writeFile(`/tmp/.subprocess_stdout`,`1.12.1
`),b.FS.writeFile(`/tmp/.subprocess_stderr`,``);return}let o=[],s=[];try{let c=(await e.run(r[0],r,{cwd:t.cwd||n.cwd,onStdout:e=>o.push(e),onStderr:e=>s.push(e),isInfoQuery:a})).exitCode;if(i===`ninja`&&a&&(o.join(`
`).trim()&&c===0||(o.length=0,o.push(`1.12.1
`),c=0)),c!==0&&x.has(i)&&(console.log(`${g}   [subprocess] Optional tool "${i}" failed (exit ${c}) — treating as non-fatal`),c=0),b.FS.writeFile(`/tmp/__dispatch_subprocess__`,String(c)),b.FS.writeFile(`/tmp/.subprocess_stdout`,o.join(`
`)),b.FS.writeFile(`/tmp/.subprocess_stderr`,s.join(`
`)),console.log(`${g}   [subprocess] Done: exitCode=${c}`),s.length>0)for(let e of s)console.error(`${g}   [subprocess] stderr: ${e}`)}catch(e){let t=e instanceof Error?e.message:String(e);console.error(`${g}   [subprocess] Error: ${t}`),b.FS.writeFile(`/tmp/__dispatch_subprocess__`,`1`),b.FS.writeFile(`/tmp/.subprocess_stdout`,``),b.FS.writeFile(`/tmp/.subprocess_stderr`,t)}},E.subprocessDispatch=y.subprocessDispatch,console.log(`${g}   Installed subprocess dispatch via subprocessDispatch hook (Module["subprocessDispatch"] = ${typeof E.subprocessDispatch})`)}}let A=x.has(r),j=this.getOutputPathFromArgv(t,n.cwd),M=null;if(A&&j)try{let e=await this.vfs.fetchFile(j);e&&(M=new Uint8Array(e))}catch{}let N=performance.now(),P=t.slice(1);console.log(`${g}   Step 4/4: callMain([${P.map(e=>`"${e}"`).join(`, `)}])...`);let F;try{if(typeof E.callMain==`function`){let e=E.callMain(P);if(e&&typeof e.then==`function`){console.log(`${g}   callMain returned a Promise — awaiting Asyncify completion...`);let t=!1,n=setInterval(()=>{t||console.warn(`${g}   ⏳ callMain still pending after ${_(N)} — WASM may be stuck`)},1e4);try{F=await e??0}finally{t=!0,clearInterval(n)}}else F=e??0}else console.warn(`${g}   ⚠️ callMain not found — module may have run during init`),F=E.EXITSTATUS??0;console.log(`${g}   Step 4/4 done: exitCode=${F} in ${_(N)}`)}catch(e){if(e&&typeof e==`object`&&`status`in e)F=e.status,console.log(`${g}   Step 4/4 done: process exited with status=${F} in ${_(N)}`);else{F=E.EXITSTATUS??1;let t=e instanceof Error?e.message:String(e);if(t.includes(`exit(0)`)||F===0)F=0,console.log(`${g}   Step 4/4 done: clean exit via throw in ${_(N)}`);else{console.error(`${g} ❌ callMain threw: ${t}`),e instanceof Error&&e.stack&&console.error(`${g}   Stack trace: ${e.stack}`);try{let e=E.wasmMemory;e&&console.error(`${g}   WASM memory: ${(e.buffer.byteLength/1024/1024).toFixed(1)}MB`)}catch{}s.length>0&&console.error(`${g}   stderr before abort: ${s.join(`; `).slice(0,500)}`),s.push(t),n.onStderr?.(t)}}}if(m?.(),u&&F===120&&(console.log(`${g}   Treating exit code 120 as success (CPython Py_FinalizeEx failure in WASM)`),F=0),A&&F!==0&&j&&M&&(this.vfs.writeFileSync(j,M),console.log(`${g}   Restored output artifact after optional tool failure: ${j} (${M.length}B)`)),F===0&&E.FS&&j){let e=this.tryReadProcessFile(E.FS,j,O);if(e)this.vfs.writeFileSync(j,e),console.log(`${g}   Persisted output artifact: ${j} (${e.length}B)`);else{console.warn(`${g}   ⚠ Output artifact MISSING at ${j}`);try{let e=j.substring(0,j.lastIndexOf(`/`))||`/`,t=E.FS.readdir(e).filter(e=>e!==`.`&&e!==`..`);console.warn(`${g}     readdir(${e}) = [${t.join(`, `)}]`);for(let n of t)try{let t=(e===`/`?``:e)+`/`+n,r=E.FS.stat(t);console.warn(`${g}     ${t} size=${r.size} mode=0o${(r.mode&4095).toString(8)}`)}catch(e){console.warn(`${g}     stat(${n}) failed: ${e.message}`)}}catch(e){console.warn(`${g}     readdir failed: ${e.message}`)}for(let e of[`/tmp`,`/home/user`])if(e!==j.substring(0,j.lastIndexOf(`/`)))try{let t=E.FS.readdir(e).filter(e=>e!==`.`&&e!==`..`);console.warn(`${g}     readdir(${e}) = [${t.join(`, `)}]`)}catch{}}}if(u&&E.FS)try{try{let e=new TextDecoder().decode(E.FS.readFile(`/tmp/site_init.ok`));console.log(`${g}   site_init.ok:\n${e}`)}catch{}try{let e=new TextDecoder().decode(E.FS.readFile(`/tmp/python_error.txt`));e.length>0&&console.log(`${g}   python_error.txt:\n${e}`);for(let t of e.split(`
`))t.length>0&&(s.push(t),n.onStderr?.(t))}catch{}try{let e=new TextDecoder().decode(E.FS.readFile(`/tmp/stderr.log`));if(e.length>0){console.log(`${g}   stderr.log:\n${e}`);for(let t of e.split(`
`))t.length>0&&(s.push(t),n.onStderr?.(t))}}catch{}try{let e=new TextDecoder().decode(E.FS.readFile(`/tmp/stdout.log`));if(e.length>0)for(let t of e.split(`
`))t.length>0&&(o.push(t),n.onStdout?.(t))}catch{}}catch{}return console.log(`${g}   Process complete, releasing WASM instance (total spawn: ${_(a)})`),{exitCode:F,stdout:o.join(`
`),stderr:s.join(`
`)}}installToolStubs(e){let t=new TextEncoder().encode(`stub
`),n=[`/usr/bin/clang`,`/usr/bin/clang++`,`/usr/bin/wasm-ld`,`/usr/bin/lld`,`/usr/bin/llvm-ar`,`/usr/bin/llvm-nm`,`/usr/bin/llvm-objcopy`,`/usr/bin/llc`,`/usr/bin/wasm-opt`,`/usr/bin/wasm-as`,`/usr/bin/wasm-ctor-eval`,`/usr/bin/wasm-emscripten-finalize`,`/usr/bin/wasm-metadce`,`/usr/bin/node`,`/usr/bin/python3`,`/usr/bin/em++`,`/usr/bin/emcc`,`/usr/bin/ninja`,`/usr/bin/cmake`];for(let r of n)e.set(r,t);console.log(`${g}   Created ${n.length} tool stubs in fileData`)}preSeedCmakeBuildDir(e,t,n,r,i){let a=`${this.extractCmakeBuildDir(e)}/CMakeFiles/${S}`,o=new TextEncoder,s=[];try{r.FS.mkdirTree(a),s.push(`[cmake-preSeed] mkdirTree(${a}) OK`)}catch(e){let t=e instanceof Error?e.message:String(e);s.push(`[cmake-preSeed] ⚠️ mkdirTree(${a}) FAILED: ${t}`)}let c=[[`${a}/CMakeSystem.cmake`,C],[`${a}/CMakeCXXCompiler.cmake`,w],[`${a}/CMakeCCompiler.cmake`,T]];for(let[e,i]of c){let a=o.encode(i);t.set(e,a);try{r.FS.writeFile(e,a),s.push(`[cmake-preSeed] FS.writeFile(${e}) OK (${a.length}B)`)}catch(t){let n=t instanceof Error?t.message:String(t);s.push(`[cmake-preSeed] FS.writeFile(${e}) FAILED: ${n}`)}try{this.vfs.writeFileSync(e,a)}catch{}n.add(e)}s.push(`[cmake-preSeed] Done: ${a} (${c.length} files, ${n.size} protected)`);let l=s.join(`
`);console.log(l),i?.(l)}extractCmakeBuildDir(e){for(let t=0;t<e.length;t++){if(e[t]===`-B`&&t+1<e.length)return e[t+1];if(e[t].startsWith(`-B`)&&e[t].length>2)return e[t].slice(2)}return`/home/user/build`}setupProcessFS(e,t,n){let r=e.FS,i=n.isInfoQuery===!0,a=(t.__modulePath||``).includes(`python`);if(i){console.log(`${g}     [FAST] Info query — skipping FS setup`);let e=n.cwd||`/home/user`;try{r.mkdirTree(e)}catch{}try{r.chdir(e)}catch{}return{fileData:/* @__PURE__ */ new Map,protectedPaths:/* @__PURE__ */ new Set}}let o=/* @__PURE__ */ new Map;o.set(`/usr/lib/emscripten/cache/sysroot/lib`,`/usr/lib/emscripten/cache-lib`),o.set(`/usr/lib/emscripten/cache/sysroot/include`,`/usr/include`),o.set(`/usr/lib/emscripten/cache/ports`,`/usr/lib/emscripten_ports`),o.set(`/home/user/.emscripten_cache/sysroot/lib`,`/usr/lib/emscripten/cache-lib`),o.set(`/home/user/.emscripten_cache/sysroot/include`,`/usr/include`),o.set(`/home/user/.emscripten_cache/ports`,`/usr/lib/emscripten_ports`);let{fileData:s,protectedPaths:c}=h(r,t,this.vfs,{mountPoints:[`/usr`,`/etc`,`/home`,`/tmp`],pathAliases:o,runtime:e});if(a){for(let e of[`/usr/lib/emscripten/cache`,`/home/user/.emscripten_cache`]){try{r.mkdirTree(`${e}/sysroot/lib`)}catch{}try{r.mkdirTree(`${e}/sysroot/include`)}catch{}s.set(`${e}/sysroot_install.stamp`,new TextEncoder().encode(`prebuilt`))}s.set(`/etc/emscripten.config`,new TextEncoder().encode(`import os
EMSCRIPTEN_ROOT = '/usr/lib/emscripten'
LLVM_ROOT = '/usr/bin'
BINARYEN_ROOT = '/usr'
NODE_JS = '/usr/bin/node'
PYTHON = '/usr/bin/python3'
CACHE = '/usr/lib/emscripten/cache'
FROZEN_CACHE = False
COMPILER_OPTS = []
`)),console.log(`${g}     Sysroot dirs created with ${o.size} path aliases`)}let l=n.cwd||`/home/user`;try{r.mkdirTree(l)}catch{}try{r.chdir(l)}catch{}return{fileData:s,protectedPaths:c}}async runWasi(e,t={}){let n=performance.now(),r=e.length>1?e[1]:`/home/user/main.wasm`;console.log(`${g} ===== WASI RUN: ${r} =====`);let i=await this.vfs.fetchFile(r);if(!i){let e=`WASI run: compiled WASM not found: ${r}`;return console.error(`${g} ❌ ${e}`),t.onStderr?.(e),{exitCode:1,stdout:``,stderr:e}}console.log(`${g}   WASM binary: ${v(i.length)}`);let a=[],o=[],s=0,c=new TextDecoder,l=(e,n,r,i)=>{if(!E)return console.error(`${g}   [WASI] fd_write called but memory is not set!`),8;let s=new DataView(E.buffer),l=0;for(let i=0;i<r;i++){let r=n+i*8,u=s.getUint32(r,!0),d=s.getUint32(r+4,!0),f=new Uint8Array(E.buffer,u,d),p=c.decode(f,{stream:!0});l+=d,e===1?(a.push(p),t.onStdout?.(p)):e===2&&(o.push(p),t.onStderr?.(p))}return s.setUint32(i,l,!0),0},u=(e,t)=>{let n=new DataView(E.buffer);return n.setUint32(e,0,!0),n.setUint32(t,0,!0),0},d=()=>0,f=e.slice(1),p=f.map(e=>new TextEncoder().encode(e+`\0`)),m=p.reduce((e,t)=>e+t.length,0),h=(e,t)=>{let n=new DataView(E.buffer);return n.setUint32(e,f.length,!0),n.setUint32(t,m,!0),0},b=(e,t)=>{let n=new DataView(E.buffer),r=new Uint8Array(E.buffer),i=t;for(let t=0;t<p.length;t++)n.setUint32(e+t*4,i,!0),r.set(p[t],i),i+=p[t].length;return 0},x=e=>{throw s=e,console.log(`${g}   WASI proc_exit(${e})`),new y(e)},S=()=>0,C=()=>8,w=t.stdin??null;console.log(`${g}   [WASI-STDIN] stdinProvider=${w?`SET`:`NULL`}`);let T={fd_write:l,fd_read:(e,t,n,r)=>{let i=new DataView(E.buffer);if(console.log(`${g}   [WASI-STDIN] fd_read called: fd=${e}, iovsLen=${n}`),e!==0)return i.setUint32(r,0,!0),8;if(!w)return i.setUint32(r,0,!0),0;for(let e=0;e<n;e++){let n=t+e*8,a=i.getUint32(n,!0),o=i.getUint32(n+4,!0);if(o===0)continue;let s=new Uint8Array(E.buffer,a,o),c=w();if(typeof c==`object`&&c&&`then`in c)throw Error(`WASI stdin provider must be synchronous`);let l=c;return l===null||l===-1?(i.setUint32(r,0,!0),0):(s[0]=l===13?10:l,i.setUint32(r,1,!0),0)}return i.setUint32(r,0,!0),0},fd_close:S,fd_seek:C,fd_fdstat_get:(e,t)=>{let n=new DataView(E.buffer);n.setUint8(t,e<=2?2:4),n.setUint16(t+2,0,!0);let r=BigInt(0);return e===0?r=BigInt(2):(e===1||e===2)&&(r=BigInt(64)),n.setBigUint64(t+8,r,!0),n.setBigUint64(t+16,BigInt(0),!0),0},fd_prestat_get:()=>8,fd_prestat_dir_name:()=>8,proc_exit:x,environ_sizes_get:u,environ_get:d,args_sizes_get:h,args_get:b,clock_time_get:(e,t,n)=>{let r=new DataView(E.buffer),i=BigInt(Math.round(performance.now()*1e6));return r.setBigUint64(n,i,!0),0},random_get:(e,t)=>{let n=new Uint8Array(E.buffer,e,t);return crypto.getRandomValues(n),0},path_open:()=>44,path_filestat_get:()=>44,path_create_directory:()=>63,path_remove_directory:()=>63,path_unlink_file:()=>63,path_rename:()=>63,path_readlink:()=>63,path_symlink:()=>63,fd_advise:()=>0,fd_allocate:()=>63,fd_datasync:()=>0,fd_sync:()=>0,fd_tell:()=>63,fd_readdir:()=>63,fd_renumber:()=>63,fd_pwrite:()=>63,fd_pread:()=>63,poll_oneoff:(e,t,n,r)=>{let i=new DataView(E.buffer),a=0;for(let r=0;r<n;r++){let n=e+r*48,o=t+a*32,s=i.getBigUint64(n,!0),c=i.getUint8(n+8);i.setBigUint64(o,s,!0),i.setUint16(o+8,0,!0),i.setUint8(o+10,c),i.setBigUint64(o+16,BigInt(1),!0),i.setUint16(o+24,0,!0),a++}return i.setUint32(r,a,!0),0},sched_yield:()=>0,sock_accept:()=>63,sock_recv:()=>63,sock_send:()=>63,sock_shutdown:()=>63},E;try{console.log(`${g}   Compiling WASM module...`);let e=performance.now(),t=new ArrayBuffer(i.byteLength);new Uint8Array(t).set(i);let r=await WebAssembly.compile(t);console.log(`${g}   WASM compiled in ${_(e)}`);let a=WebAssembly.Module.imports(r);console.log(`${g}   WASM imports: [${a.map(e=>`${e.module}.${e.name}(${e.kind})`).join(`, `)}]`);let o={};for(let e of a)if(o[e.module]||(o[e.module]={}),e.module===`wasi_snapshot_preview1`||e.module===`wasi_unstable`){let t=T[e.name]??(()=>(console.warn(`${g}   WASI stub called: ${e.module}.${e.name}`),0));o[e.module][e.name]=t}else if(e.kind===`memory`){let t=new WebAssembly.Memory({initial:256,maximum:16384});o[e.module][e.name]=t,E=t}else e.kind===`table`?o[e.module][e.name]=new WebAssembly.Table({initial:0,element:`anyfunc`}):o[e.module][e.name]=()=>(console.warn(`${g}   Unknown import stub: ${e.module}.${e.name}`),0);console.log(`${g}   Instantiating WASM...`);let c=performance.now(),l=await WebAssembly.instantiate(r,o);console.log(`${g}   WASM instantiated in ${_(c)}`),!E&&l.exports.memory&&(E=l.exports.memory);let u=Object.keys(l.exports);console.log(`${g}   WASM exports: [${u.join(`, `)}]`);let d=l.exports._start,f=l.exports.main,p=l.exports.__wasm_call_ctors;if(p)try{p()}catch{}if(d){console.log(`${g}   Calling _start()...`);try{let e=d();e&&typeof e.then==`function`&&await e}catch(e){if(e instanceof y)s=e.code;else throw e}}else if(f){console.log(`${g}   Calling main()...`);try{let e=f(0,0);e&&typeof e.then==`function`?(await e,s=0):s=Number(e??0)}catch(e){if(e instanceof y)s=e.code;else throw e}}else console.warn(`${g}   No _start or main export found`),s=0;console.log(`${g} ===== WASI COMPLETE: exitCode=${s}, total=${_(n)} =====`)}catch(e){if(e instanceof y)s=e.code,console.log(`${g} ===== WASI COMPLETE (proc_exit): exitCode=${s}, total=${_(n)} =====`);else{let r=e instanceof Error?e.message:String(e);return console.error(`${g} ❌ WASI run error after ${_(n)}:`,r),e instanceof Error&&e.stack&&console.error(`${g}   Stack: ${e.stack}`),o.push(r),t.onStderr?.(r),{exitCode:1,stdout:a.join(`
`),stderr:o.join(`
`)}}}return{exitCode:s,stdout:a.join(`
`),stderr:o.join(`
`)}}async runJavaScript(e,t={}){let n=performance.now(),r=e.length>1?e[1]:e[0];if(console.log(`${g} ===== NODE (JS eval): ${r} =====`),r.includes(`compiler.mjs`)){console.log(`${g}   [SKIPPED] compiler.mjs (post-processing, already done by clang)`);let e=JSON.stringify({deps:{},asyncFuncs:[],extraLibraryFuncs:[]});return t.onStdout?.(e),{exitCode:0,stdout:e,stderr:``}}console.log(`${g}   Reading JS file from VFS: ${r}`);let i=await this.vfs.fetchFile(r);if(!i){let e=`File not found: ${r}`;return console.error(`${g} ❌ JS file not found: ${r}`),t.onStderr?.(e),{exitCode:1,stdout:``,stderr:e}}console.log(`${g}   JS file read: ${v(i.length)}`);let a=new TextDecoder().decode(i),o=r.replace(/\.js$/,`.wasm`),s=await this.vfs.fetchFile(o);console.log(`${g}   Companion WASM: ${o} — ${s?v(s.length):`NOT FOUND`}`);let c=[],l=[],u=e=>{c.push(e),t.onStdout?.(e)},d=e=>{l.push(e),t.onStderr?.(e)};try{let t={print:u,printErr:d,noExitRuntime:!1,arguments:e.slice(2)};s&&(t.wasmBinary=s.buffer.slice(s.byteOffset,s.byteOffset+s.byteLength));let r=()=>({assert:{ok:()=>{}},util:{parseArgs:()=>({values:{},positionals:[]}),debuglog:()=>()=>{}},fs:{readFileSync:()=>``,writeFileSync:()=>{},promises:{readFile:()=>``}},path:{resolve:(...e)=>e[e.length-1]??``},process:{argv:[],exit:()=>{},cwd:()=>`/`},module:{exports:{}},require:e=>r()[e]||{}}),i=a;i=i.replace(/import\s+(?:(?:\{[^}]*\})|(?:[a-zA-Z_$][a-zA-Z0-9_$]*))\s+from\s+['"]node:([^'"]+)['"]/g,e=>`/* `+e+` */`),i=i.replace(/import\s+\{[\s\S]*?\}\s+from\s+['"]node:([^'"]+)['"]/g,`/* multiline import removed */`);let o=r(),f=`
        return (async function(Module) {
          ${Object.entries(o).map(([e,t])=>`const ${e} = ${JSON.stringify(t,(e,t)=>typeof t==`function`?`[Function]`:t)};`).join(`
`)}
          ${i}
          return Module;
        })(Module);
      `;console.log(`${g}   Evaluating Emscripten JS module...`);let p=performance.now();await Function(`Module`,f)(t),console.log(`${g}   JS module evaluation completed in ${_(p)}`);let m=typeof t.EXITSTATUS==`number`?t.EXITSTATUS:0;return console.log(`${g} ===== NODE COMPLETE: exitCode=${m}, total=${_(n)} =====`),{exitCode:m,stdout:c.join(`
`),stderr:l.join(`
`)}}catch(e){let r=e instanceof Error?e.message:String(e);return console.error(`${g} ❌ JS eval error after ${_(n)}:`,r),l.push(r),t.onStderr?.(r),{exitCode:1,stdout:c.join(`
`),stderr:l.join(`
`)}}}resolveToolDescriptor(e){let t=b[e];if(t)return console.log(`${g}   resolveToolDescriptor: "${e}" → registry match`),t;if(e.includes(`/`)){let t=e.split(`/`).pop()||e,n=b[t];if(n)return console.log(`${g}   resolveToolDescriptor: "${e}" → basename "${t}" registry match`),n;if(t===`python3`||t===`python`||t===`python${this.versions.pythonMajorMinor}`)return{modulePath:`/usr/lib/python.wasm`}}if(e===`python3`||e===`python`)return{modulePath:`/usr/lib/python.wasm`};let n=e.includes(`/`)&&e.split(`/`).pop()||e;if(n===`emcc`||n===`em++`)return{modulePath:`/usr/lib/python.wasm`};throw Error(`Unknown tool: ${e}`)}async loadModuleFactory(e){console.log(`${g}   loadModuleFactory: ${e}`);let t=this.vfs.getBundleForFile(e);return t&&(console.log(`${g}   loadModuleFactory: preloading bundle "${t}" for ${e}`),await this.vfs.preloadBundle(t)),s(e,{getGlueUrl:e=>{let t=e.replace(/\.wasm$/,`.mjs`),n=this.vfs.getUrl(t);if(n&&n.startsWith(`blob:`))return n;let r=this.vfs.getUrl(e);return r?r.replace(/\.(br|gz)$/,``).replace(/\.wasm$/,`.mjs`):`/cdn${e.replace(`.wasm`,`.mjs`)}`},...e.includes(`python`)?{patchGlueContent:e=>{if(e.includes(`__dispatch_subprocess__`))return console.log(`${g}   patchGlueContent: python.mjs already patched`),e;let t=`path=SYSCALLS.getStr(path);path=SYSCALLS.calculateAt(dirfd,path);var mode=varargs?syscallGetVarargI():0;`;if(!e.includes(t))return console.warn(`${g}   patchGlueContent: needle not found in python.mjs, skipping patch`),e;let n=e.replace(t,`path=SYSCALLS.getStr(path);path=SYSCALLS.calculateAt(dirfd,path);var mode=varargs?syscallGetVarargI():0;if(path==="/tmp/__dispatch_subprocess__"&&Module["subprocessDispatch"]){return Asyncify.handleAsync(function(){return Module["subprocessDispatch"]().then(function(){return FS.open(path,flags,mode).fd})})}`);return console.log(`${g}   patchGlueContent: patched ___syscall_openat for subprocess dispatch`),n}}:{}})}parseCommand(e){let t=[],n=``,r=null;for(let i of e)r?i===r?r=null:n+=i:i===`"`||i===`'`?r=i:i===` `||i===`	`?n&&=(t.push(n),``):n+=i;return n&&t.push(n),t}};let D=`__idbfs_version__`;var O=class{dbName;volatile;version;idb=null;writeCache=/* @__PURE__ */ new Map;constructor(e,t){this.dbName=e,this.volatile=t?.volatile??!1,this.version=t?.version}async init(){if(!this.volatile&&(this.idb=await new Promise((e,t)=>{let n=indexedDB.open(this.dbName,1);n.onerror=()=>t(n.error),n.onsuccess=()=>e(n.result),n.onupgradeneeded=e=>{let t=e.target.result;t.objectStoreNames.contains(`files`)||t.createObjectStore(`files`,{keyPath:`path`})}}),this.version!==void 0)){let e=await this.dbGet(D),t=e?new TextDecoder().decode(e.data):null;t!==this.version&&(console.log(`[IDBFS:${this.dbName}] Version changed (${t} → ${this.version}), clearing store`),await this.dbClear(),await this.dbPut({path:D,data:new TextEncoder().encode(this.version),dir:!1,mtime:Date.now()}))}}async preloadAll(){}normalizePath(e){let t=e.split(`/`).filter(e=>e&&e!==`.`),n=[];for(let e of t)e===`..`?n.pop():n.push(e);return`/`+n.join(`/`)}ensureParentDirInCache(e){let t=e.substring(0,e.lastIndexOf(`/`))||`/`;t!==`/`&&!this.writeCache.has(t)&&(this.ensureParentDirInCache(t),this.writeCache.set(t,{path:t,data:/* @__PURE__ */ new Uint8Array,dir:!0,mtime:Date.now()}))}async dbGet(e){return this.idb?new Promise(t=>{let n=this.idb.transaction(`files`,`readonly`).objectStore(`files`).get(e);n.onsuccess=()=>t(n.result??null),n.onerror=()=>t(null)}):null}async dbPut(e){if(this.idb)return new Promise((t,n)=>{let r=this.idb.transaction(`files`,`readwrite`).objectStore(`files`).put(e);r.onsuccess=()=>t(),r.onerror=()=>n(r.error)})}async dbDelete(e){if(this.idb)return new Promise((t,n)=>{let r=this.idb.transaction(`files`,`readwrite`).objectStore(`files`).delete(e);r.onsuccess=()=>t(),r.onerror=()=>n(r.error)})}async dbClear(){if(this.idb)return new Promise((e,t)=>{let n=this.idb.transaction(`files`,`readwrite`).objectStore(`files`).clear();n.onsuccess=()=>{this.writeCache.clear(),e()},n.onerror=()=>t(n.error)})}async dbKeys(e){return this.idb?new Promise(t=>{let n=this.idb.transaction(`files`,`readonly`).objectStore(`files`).openKeyCursor(),r=[],i=e.endsWith(`/`)?e:e+`/`;n.onsuccess=()=>{let a=n.result;if(!a){t(r);return}let o=a.primaryKey;(o===e||o.startsWith(i))&&r.push(o),a.continue()},n.onerror=()=>t([])}):[]}memKeys(e){let t=[],n=e.endsWith(`/`)?e:e+`/`;for(let r of this.writeCache.keys())(r===e||r.startsWith(n))&&t.push(r);return t}async readFile(e){let t=this.normalizePath(e),n=this.writeCache.get(t);if(n)return n.dir?null:n.data;if(this.volatile)return null;let r=await this.dbGet(t);return!r||r.dir?null:r.data}readFileSync(e){let t=this.writeCache.get(this.normalizePath(e));return t&&!t.dir?t.data:null}writeFileSync(e,t){let n=this.normalizePath(e);this.ensureParentDirInCache(n);let r={path:n,data:t,dir:!1,mtime:Date.now()};this.writeCache.set(n,r),!this.volatile&&this.idb&&this.dbPut(r).catch(()=>{})}statSync(e){let t=this.writeCache.get(this.normalizePath(e));return t?{type:t.dir?`dir`:`file`,size:t.data?.length??0,mode:t.dir?493:420,mtimeNs:BigInt(t.mtime)*1000000n}:null}readdirSync(e){let t=this.normalizePath(e),n=t===`/`?`/`:t+`/`,r=/* @__PURE__ */ new Set;for(let e of this.writeCache.keys())if(e.startsWith(n)){let t=e.slice(n.length).split(`/`)[0];t&&r.add(t)}return[...r]}existsSync(e){return this.writeCache.has(this.normalizePath(e))}mkdirSync(e){let t=this.normalizePath(e);if(this.writeCache.has(t))return;this.ensureParentDirInCache(t);let n={path:t,data:/* @__PURE__ */ new Uint8Array,dir:!0,mtime:Date.now()};this.writeCache.set(t,n),!this.volatile&&this.idb&&this.dbPut(n).catch(()=>{})}deleteFileSync(e){let t=this.normalizePath(e),n=this.writeCache.get(t);return!n||n.dir?!1:(this.writeCache.delete(t),!this.volatile&&this.idb&&this.dbDelete(t).catch(()=>{}),!0)}async writeFile(e,t){let n=this.normalizePath(e);this.ensureParentDirInCache(n);let r={path:n,data:t,dir:!1,mtime:Date.now()};if(this.writeCache.set(n,r),!this.volatile){let e=n.substring(0,n.lastIndexOf(`/`))||`/`;e!==`/`&&this.writeCache.get(e)&&!await this.dbGet(e)&&await this.persistDirChain(e),await this.dbPut(r)}return!0}async persistDirChain(e){let t=e.substring(0,e.lastIndexOf(`/`))||`/`;t!==`/`&&this.writeCache.get(t)&&!await this.dbGet(t)&&await this.persistDirChain(t);let n=this.writeCache.get(e);n&&await this.dbPut(n)}async exists(e){let t=this.normalizePath(e);if(this.writeCache.has(t))return!0;if(this.volatile)return!1;let n=await this.dbGet(t);return n&&this.writeCache.set(t,n),n!==null}async stat(e){let t=this.normalizePath(e),n=this.writeCache.get(t);return!n&&!this.volatile&&(n=await this.dbGet(t)??void 0,n&&this.writeCache.set(t,n)),n?{type:n.dir?`dir`:`file`,size:n.data?.length??0,mode:n.dir?493:420,mtimeNs:BigInt(n.mtime)*1000000n}:null}async readdir(e){let t=this.normalizePath(e),n=t===`/`?`/`:t+`/`,r=this.volatile?this.memKeys(n):await this.dbKeys(n);if(!this.volatile){let e=this.memKeys(n);for(let t of e)r.includes(t)||r.push(t)}let i=/* @__PURE__ */ new Set;for(let e of r)if(e.startsWith(n)){let t=e.slice(n.length).split(`/`)[0];t&&i.add(t)}return[...i]}async deleteFile(e){let t=this.normalizePath(e),n=this.writeCache.get(t);if(n)return!n.dir&&(this.writeCache.delete(t),this.volatile||await this.dbDelete(t),!0);if(this.volatile)return!1;let r=await this.dbGet(t);return!r||r.dir?!1:(await this.dbDelete(t),!0)}async mkdir(e){let t=this.normalizePath(e);if(this.writeCache.has(t)||!this.volatile&&await this.dbGet(t))return!1;this.ensureParentDirInCache(t);let n={path:t,data:/* @__PURE__ */ new Uint8Array,dir:!0,mtime:Date.now()};return this.writeCache.set(t,n),this.volatile||(await this.persistDirChain(t),await this.dbPut(n)),!0}async clear(){this.writeCache.clear(),!this.volatile&&this.idb&&await this.dbClear()}},k=class e{manifest;static customBrotliDecompressor=null;pendingFetches=/* @__PURE__ */ new Map;pendingBundles=/* @__PURE__ */ new Map;blobUrls=/* @__PURE__ */ new Map;loadedBundles=/* @__PURE__ */ new Set;idb=null;dbName;dirIndex=/* @__PURE__ */ new Map;static P=`[Emception:LazyFS]`;static fmtSize(e){return e<1024?`${e}B`:e<1048576?`${(e/1024).toFixed(1)}KB`:`${(e/1048576).toFixed(1)}MB`}constructor(e,t=`lazyfs-cache-v3`){this.manifest=e,this.dbName=t,this.buildDirIndex()}buildDirIndex(){for(let e of Object.keys(this.manifest.files)){let t=e.substring(0,e.lastIndexOf(`/`))||`/`,n=e.substring(e.lastIndexOf(`/`)+1);if(!n)continue;let r=this.dirIndex.get(t);for(r||(r=/* @__PURE__ */ new Set,this.dirIndex.set(t,r)),r.add(n);t!==`/`;){let e=t.substring(0,t.lastIndexOf(`/`))||`/`,n=t.substring(t.lastIndexOf(`/`)+1),r=this.dirIndex.get(e);if(r||(r=/* @__PURE__ */ new Set,this.dirIndex.set(e,r)),r.has(n))break;r.add(n),t=e}}}async init(){let t=performance.now(),{P:n}=e;console.log(`${n} Initializing (dbName=${this.dbName})...`),this.idb=await this.openDatabase(),console.log(`${n}   IDB opened`),await this.invalidateStaleCache(),console.log(`${n}   Stale cache entries invalidated`);let r=Object.entries(this.manifest.files).filter(([,e])=>e.priority===`critical`).map(([e])=>e);r.length>0&&(console.log(`${n}   Preloading ${r.length} critical file(s): ${r.join(`, `)}`),await this.preload(r)),console.log(`${n} Init complete in ${(performance.now()-t).toFixed(1)}ms (manifest: ${Object.keys(this.manifest.files).length} files)`)}async invalidateStaleCache(){if(!this.idb)return;let e=this.idb.transaction(`files`,`readwrite`).objectStore(`files`).openCursor();await new Promise(t=>{e.onsuccess=()=>{let n=e.result;if(!n){t();return}let{path:r,hash:i}=n.value,a=this.manifest.files[r];a&&a.hash===i||n.delete(),n.continue()},e.onerror=()=>t()})}openDatabase(){return new Promise((e,t)=>{let n=indexedDB.open(this.dbName,1);n.onerror=()=>t(n.error),n.onsuccess=()=>e(n.result),n.onupgradeneeded=e=>{let t=e.target.result;t.objectStoreNames.contains(`files`)||t.createObjectStore(`files`,{keyPath:`path`})}})}async readFile(t){let{P:n,fmtSize:r}=e,i=this.normalizePath(t),a=this.manifest.files[i];if(!a)return null;if(a.symlink){let e=this.resolveSymlink(i,a.symlink);return this.readFile(e)}let o=await this.idbGet(i);if(o&&o.hash===a.hash)return o.data;if(this.pendingFetches.has(i))return this.pendingFetches.get(i);performance.now();let s=this.fetchFile(i,a);this.pendingFetches.set(i,s);try{return await s}finally{this.pendingFetches.delete(i)}}createBlobUrl(e,t){if(this.blobUrls.has(e))return;let n=`application/octet-stream`;e.endsWith(`.wasm`)?n=`application/wasm`:(e.endsWith(`.mjs`)||e.endsWith(`.js`))&&(n=`text/javascript`);let r=new Blob([t.buffer],{type:n});this.blobUrls.set(e,URL.createObjectURL(r))}async fetchFile(t,n){let{P:r}=e;if(!n.bundle)throw console.error(`${r}   fetchFile: ${t} has no bundle assignment — regenerate bundles`),Error(`File ${t} is not assigned to any bundle. Run build:bundles to fix.`);console.log(`${r}   fetchFile: ${t} — loading from bundle "${n.bundle}"`),await this.loadBundle(n.bundle,t);let i=await this.idbGet(t);if(i)return i.data;throw Error(`File ${t} not found in IDB after loading bundle ${n.bundle}`)}async loadBundle(t,n){let{P:r,fmtSize:i}=e,a=this.manifest.bundles[t];if(!a)throw Error(`Bundle not found: ${t}`);if(this.loadedBundles.has(t))return;if(this.pendingBundles.has(t))return console.log(`${r}   loadBundle: "${t}" — COALESCING with pending bundle fetch`),this.pendingBundles.get(t);let o=this.loadBundleImpl(t,a,n);this.pendingBundles.set(t,o);try{await o}finally{this.pendingBundles.delete(t)}}async loadBundleImpl(t,n,r){let{P:i,fmtSize:a}=e,o=performance.now();console.log(`${i}   loadBundle: fetching "${t}" (${n.files.length} files, expected ${a(n.size)}) — triggered by: ${r??`unknown`}`);let s=await fetch(n.url);if(!s.ok)throw Error(`Failed to fetch bundle ${t}: HTTP ${s.status}`);let c=new Uint8Array(await s.arrayBuffer()),l=c.length;console.log(`${i}   loadBundle: received ${a(l)}`);let u=await this.computeHash(c);if(u!==n.hash)throw console.error(`${i}   loadBundle: HASH MISMATCH for "${t}": expected ${n.hash.slice(0,12)}..., got ${u.slice(0,12)}...`),Error(`Bundle hash mismatch for ${t}`);if(n.url.endsWith(`.tar.br`)||n.url.endsWith(`.br`)){let e=performance.now();c=new Uint8Array(await this.decompressBrotli(c)),console.log(`${i}   loadBundle: brotli decompressed ${a(l)} → ${a(c.length)} in ${(performance.now()-e).toFixed(1)}ms`)}else if(n.url.endsWith(`.tar.gz`)||n.url.endsWith(`.gz`)){let e=performance.now();c=new Uint8Array(await this.decompressGzip(c)),console.log(`${i}   loadBundle: gzip decompressed ${a(l)} → ${a(c.length)} in ${(performance.now()-e).toFixed(1)}ms`)}await this.extractTar(c),this.loadedBundles.add(t),console.log(`${i}   loadBundle: "${t}" extracted ${n.files.length} files in ${(performance.now()-o).toFixed(1)}ms`)}async idbPutBatch(e){if(this.idb&&e.length!==0)return new Promise((t,n)=>{let r=this.idb.transaction(`files`,`readwrite`),i=r.objectStore(`files`);for(let t of e)i.put({path:t.path,data:t.data,hash:t.hash});r.oncomplete=()=>t(),r.onerror=()=>n(r.error)})}async extractTar(e){let t=[],n=0;for(;n<e.length;){let r=e.slice(n,n+512);if(n+=512,r.every(e=>e===0))break;let i=`/`+this.readTarString(r,0,100).replace(/\0+$/,``),a=parseInt(this.readTarString(r,124,12),8)||0,o=r[156],s=e.slice(n,n+a);if(n+=Math.ceil(a/512)*512,o===48||o===0){let e=new Uint8Array(s),n=this.manifest.files[i];n&&t.push({path:i,data:e,hash:n.hash}),(i.endsWith(`.wasm`)||i.endsWith(`.mjs`)||i.endsWith(`.js`))&&this.createBlobUrl(i,e)}}await this.idbPutBatch(t)}async exists(e){let t=this.normalizePath(e);return this.existsSync(t)}existsSync(e){let t=this.normalizePath(e);return t in this.manifest.files||this.dirIndex.has(t)}async stat(e){return this.statSync(this.normalizePath(e))}statSync(e){let t=this.normalizePath(e),n=this.manifest.files[t];return n?{type:n.symlink?`symlink`:`file`,size:n.size??0,mode:n.executable?493:420,mtimeNs:BigInt(Date.parse(this.manifest.generated))*1000000n,...n.symlink?{symlinkTarget:n.symlink}:{}}:this.dirIndex.has(t)?{type:`dir`,size:0,mode:493,mtimeNs:BigInt(Date.parse(this.manifest.generated))*1000000n}:null}async readdir(e){return this.readdirSync(this.normalizePath(e))}readdirSync(e){let t=this.normalizePath(e),n=this.dirIndex.get(t);return n?[...n]:[]}readFileSync(e){return null}async preload(e){await Promise.all(e.map(e=>this.readFile(e).catch(()=>null)))}async preloadBundle(e){return this.loadBundle(e)}async preloadAllBundles(){let t=Object.keys(this.manifest.bundles);if(t.length===0)return;let{P:n}=e;console.log(`${n} preloadAllBundles: loading ${t.length} bundles...`);let r=performance.now();await Promise.all(t.map(e=>this.loadBundle(e))),console.log(`${n} preloadAllBundles: done in ${(performance.now()-r).toFixed(1)}ms`)}async preloadDir(t){let n=this.normalizePath(t),r=[];if(this.collectFilesInDir(n,r),r.length>0){let{P:t}=e;console.log(`${t} preloadDir: ${n} → ${r.length} files`),await this.preload(r)}}collectFilesInDir(e,t){let n=this.dirIndex.get(e);if(n)for(let r of n){let n=e===`/`?`/${r}`:`${e}/${r}`;this.manifest.files[n]&&t.push(n),this.dirIndex.has(n)&&this.collectFilesInDir(n,t)}}getBundleForFile(e){let t=this.normalizePath(e);return this.manifest.files[t]?.bundle}getBundleFilePaths(e){return this.manifest.bundles[e]?.files??[]}async getUrlAsync(e){let t=this.normalizePath(e),n=this.manifest.files[t];return n?(n.bundle&&await this.loadBundle(n.bundle),this.getUrl(e)):``}async writeFile(){return!1}async deleteFile(){return!1}async mkdir(){return!1}getUrl(e){let t=this.normalizePath(e);return this.manifest.files[t]?this.blobUrls.get(t)||`${this.manifest.baseUrl}${e}`:``}normalizePath(e){let t=e.split(`/`).filter(e=>e&&e!==`.`),n=[];for(let e of t)e===`..`?n.pop():n.push(e);return`/`+n.join(`/`)}resolveSymlink(e,t){if(t.startsWith(`/`))return t;let n=e.substring(0,e.lastIndexOf(`/`));return this.normalizePath(n+`/`+t)}async idbGet(e){return this.idb?new Promise(t=>{let n=this.idb.transaction(`files`,`readonly`).objectStore(`files`).get(e);n.onsuccess=()=>t(n.result??null),n.onerror=()=>t(null)}):null}async idbPut(e,t,n){if(this.idb)return new Promise((r,i)=>{let a=this.idb.transaction(`files`,`readwrite`).objectStore(`files`).put({path:e,data:t,hash:n});a.onsuccess=()=>r(),a.onerror=()=>i(a.error)})}readTarString(e,t,n){let r=e.slice(t,t+n),i=r.indexOf(0);return new TextDecoder().decode(i>=0?r.slice(0,i):r)}async computeHash(e){let t=await crypto.subtle.digest(`SHA-256`,e.buffer);return[...new Uint8Array(t)].map(e=>e.toString(16).padStart(2,`0`)).join(``)}async decompressGzip(e){let t=new DecompressionStream(`gzip`),n=t.writable.getWriter();n.write(new Uint8Array(e)),n.close();let r=t.readable.getReader(),i=[];for(;;){let{done:e,value:t}=await r.read();if(e)break;i.push(t)}let a=i.reduce((e,t)=>e+t.length,0),o=new Uint8Array(a),s=0;for(let e of i)o.set(new Uint8Array(e),s),s+=e.length;return new Uint8Array(o)}async decompressBrotli(t){let{P:n,fmtSize:r}=e;try{let e=new DecompressionStream(`br`),n=e.writable.getWriter();n.write(new Uint8Array(t)),n.close();let r=e.readable.getReader(),i=[];for(;;){let{done:e,value:t}=await r.read();if(e)break;i.push(t)}let a=i.reduce((e,t)=>e+t.length,0),o=new Uint8Array(a),s=0;for(let e of i)o.set(new Uint8Array(e),s),s+=e.length;return o}catch{if(console.warn(`${n} DecompressionStream("br") not supported, falling back to bundled WASM (${r(t.length)})`),e.customBrotliDecompressor)return new Uint8Array(e.customBrotliDecompressor(t));throw Error(`Brotli decompression failed: DecompressionStream("br") is not supported and no customBrotliDecompressor was injected. Use a browser that supports Brotli natively.`)}}};function A(e,t){return{overlay:e,lazyFs:t,async fetchFile(t){return e.readFile(t)},getUrl(e){return t.getUrl(e)},async getUrlAsync(e){return t.getUrlAsync(e)},async preloadBundle(e){return t.preloadBundle(e)},getBundleForFile(e){return t.getBundleForFile(e)},getBundleFilePaths(e){return t.getBundleFilePaths(e)},readFileSync(t){return e.readFileSync(t)},writeFileSync(t,n){e.writeFileSync(t,n)},statSync(t){return e.statSync(t)},readdirSync(t){return e.readdirSync(t)},existsSync(t){return e.existsSync(t)},mkdirSync(t){e.mkdirSync(t)},deleteFileSync(t){return e.deleteFileSync(t)},async preloadDir(e){return t.preloadDir(e)}}}let j=`[Emception:Worker]`,M={log:console.log.bind(console),warn:console.warn.bind(console),error:console.error.bind(console),info:console.info.bind(console),debug:console.debug.bind(console)};function N(e,t){M[e](...t);try{let n=t.map(e=>typeof e==`string`||typeof e==`number`||typeof e==`boolean`||e==null?e:String(e));self.postMessage({type:`log`,level:e,args:n})}catch{}}console.log=(...e)=>N(`log`,e),console.warn=(...e)=>N(`warn`,e),console.error=(...e)=>N(`error`,e),console.info=(...e)=>N(`info`,e),console.debug=(...e)=>N(`debug`,e);let P=``;function F(e){return new Promise(t=>setTimeout(t,e))}async function I(e,t=3){let n;for(let r=1;r<=t;r++)try{let t=await fetch(e,{cache:`no-store`}),n=await t.text();if(!t.ok)throw Error(`HTTP ${t.status} ${t.statusText}`);if(n.trimStart().startsWith(`<`))throw Error(`received HTML instead of manifest JSON`);return JSON.parse(n)}catch(e){n=e,r<t&&await F(200*r)}throw Error(`Failed to load manifest from ${e}: ${n instanceof Error?n.message:String(n)}`)}let L=self.fetch.bind(self);self.fetch=(e,t)=>(typeof e==`string`&&e.startsWith(`/`)&&P&&(e=`${P}${e}`),L(e,t));let R=null,z=null,B=null,V=4096;function H(){let e=new SharedArrayBuffer(Int32Array.BYTES_PER_ELEMENT*3),t=new SharedArrayBuffer(V),n=new Int32Array(e),r=new Uint8Array(t);return{controlBuffer:e,dataBuffer:t,readByte:()=>{for(;;){let e=Atomics.load(n,0),t=Atomics.load(n,1);if(e!==t){let t=r[e]??0;return Atomics.store(n,0,(e+1)%V),t}if(Atomics.load(n,2)===1)return-1;Atomics.wait(n,1,t)}},close:()=>{Atomics.store(n,2,1),Atomics.notify(n,1,1)}}}function U(e,t){t&&t.length>0?self.postMessage(e,{transfer:t}):self.postMessage(e)}let W=new class{byteBuffer=[];byteResolvers=[];shellSharedStdin=null;supportsSynchronousExclusiveStdin=!0;readByte(){return this.byteBuffer.length>0?this.byteBuffer.shift():new Promise(e=>{this.byteResolvers.push(e)})}pushByte(e){this.byteResolvers.length>0?this.byteResolvers.shift()(e):this.byteBuffer.push(e)}writeLine(e){U({type:`shellOutput`,text:e})}write(e){U({type:`shellWrite`,text:e})}writeError(e){U({type:`shellOutput`,text:`\x1b[31m${e}\x1b[0m`})}clear(){U({type:`shellClear`})}setStdinEcho(e){U({type:`shellSetEcho`,enabled:e})}enterExclusiveStdin(){this.shellSharedStdin||typeof SharedArrayBuffer>`u`||(this.shellSharedStdin=H(),U({type:`shellStdinRequest`,controlBuffer:this.shellSharedStdin.controlBuffer,dataBuffer:this.shellSharedStdin.dataBuffer}))}exitExclusiveStdin(){this.shellSharedStdin?.close(),this.shellSharedStdin=null,U({type:`shellExclusiveStdin`,enter:!1})}readByteExclusive(){return this.shellSharedStdin?.readByte()??-1}};async function G(i,a){let o=performance.now(),s=e=>`${(performance.now()-e).toFixed(1)}ms`;console.log(`${j} ===== BOOT START =====`),console.log(`${j} Async strategy: ${t()}`);let c=performance.now(),l=await I(i),u=i.replace(/\/[^/]*$/,``);if(l.baseUrl=u,l.bundles)for(let e of Object.values(l.bundles))e.url&&!e.url.startsWith(`http`)&&(e.url=u+(e.url.startsWith(`/cdn`)?e.url.slice(4):e.url));let d=Object.keys(l.files).length,f=l.bundles?Object.keys(l.bundles).length:0;console.log(`${j} Step 1/6 done: manifest loaded (${d} files, ${f} bundles, baseUrl=${l.baseUrl}) in ${s(c)}`);let p=performance.now(),m=new k(l);await m.init(),console.log(`${j} Step 2/6 done: LazyFS ready in ${s(p)}`);let h=performance.now(),g=new O(`overlay-writes`,{version:[l.baseUrl,String(l.version),l.generated,String(Object.keys(l.files).length)].join(`:`)}),_=new O(`tmp-fs`,{volatile:!0}),v=new O(`user-files`);await g.init(),await _.init(),await v.init(),console.log(`${j} Step 3/6 done: writable FS layers ready in ${s(h)}`);let y=performance.now(),b=new e(m,g);b.mount(`/tmp`,_),b.mount(`/home`,v),await b.mkdir(`/tmp`),await b.mkdir(`/home`),await b.mkdir(`/home/user`),z=A(b,m),console.log(`${j} Step 4/6 done: VFS assembled in ${s(y)}`);let x=performance.now();new n;let S={pythonMajorMinor:a?.pythonMajorMinor??l.toolVersions?.pythonMajorMinor??`3.13`,pythonMajorMinorCompact:a?.pythonMajorMinorCompact??l.toolVersions?.pythonMajorMinorCompact??`313`};R=new E(z,S),B=new r(R,W,z),console.log(`${j} Step 5/6 done: all components created in ${s(x)}`),B.start(),console.log(`${j} Step 6/6 done: shell started`),console.log(`${j} ===== BOOT COMPLETE in ${s(o)} =====`)}async function K(e,t,n,r){if(!R){U({type:`runResult`,id:e,exitCode:1,stdout:``,stderr:`Worker not booted`});return}let i,a=null;r.wantStdin&&(typeof SharedArrayBuffer<`u`?(a=H(),i=()=>a.readByte(),U({type:`stdinRequest`,id:e,controlBuffer:a.controlBuffer,dataBuffer:a.dataBuffer})):(console.warn(`${j} SharedArrayBuffer unavailable; interactive WASI stdin will be degraded`),i=()=>-1));let o=await R.run(t,n,{env:r.env,cwd:r.cwd,onStdout:t=>U({type:`stdout`,id:e,text:t}),onStderr:t=>U({type:`stderr`,id:e,text:t}),stdin:i,hints:r.hints});a?.close(),U({type:`runResult`,id:e,exitCode:o.exitCode,stdout:o.stdout,stderr:o.stderr})}self.onmessage=async e=>{let t=e.data;switch(t.type){case`boot`:try{P=t.origin||``;try{let e=t.manifestUrl.replace(/\/[^/]*$/,``),n=`${e}/brotli_wasm.js`,r=`${e}/brotli_wasm.wasm`,i=await L(r,{cache:`no-store`}).catch(()=>null);if(!i||!i.ok)throw Error(`Failed to fetch ${r}: HTTP ${i?.status??`no response`}`);let a=await i.arrayBuffer(),o=new Uint8Array(a);if(o.length<4||o[0]!==0||o[1]!==97||o[2]!==115||o[3]!==109){let e=[...o.subarray(0,4)].map(e=>e.toString(16).padStart(2,`0`)).join(` `);throw Error(`${r} is not a wasm module (got ${o.length}B starting with ${e})`)}let s=await L(n,{cache:`no-store`});if(!s.ok)throw Error(`Failed to fetch ${n}: HTTP ${s.status}`);let c=await s.text();if(c.trimStart().startsWith(`<`))throw Error(`Failed to fetch ${n}: received HTML instead of JS`);let l=new Blob([c],{type:`text/javascript`}),u=URL.createObjectURL(l),d=await import(
/* @vite-ignore */
/* webpackIgnore: true */
u);if(typeof d.default!=`function`)throw URL.revokeObjectURL(u),Error(`brotli_wasm.js does not export a default factory — rebuild with -sMODULARIZE=1 -sEXPORT_ES6=1 (see tools/emception/scripts/build-brotli.ts).`);let f=await d.default({wasmBinary:a,locateFile:e=>e.endsWith(`.wasm`)?r:e});URL.revokeObjectURL(u);let p=f.cwrap(`brotli_decompress_buffer`,`number`,[`number`,`number`,`number`]),m=f.cwrap(`brotli_free_buffer`,null,[`number`]),h=f.cwrap(`brotli_get_last_error_message`,`string`,[]);k.customBrotliDecompressor=e=>{let t=f._malloc(Math.max(e.length,1)),n=f._malloc(4),r=0;try{if(e.length>0&&f.HEAPU8.set(e,t),f.HEAPU32[n>>>2]=0,r=p(t,e.length,n),!r)throw Error(h()||`brotli decompression failed`);let i=f.HEAPU32[n>>>2]>>>0;return new Uint8Array(f.HEAPU8.subarray(r,r+i))}finally{r&&m(r),f._free(n),f._free(t)}},console.log(`${j} local brotli (Emscripten) loaded from ${r} and injected into LazyFS`)}catch(e){console.warn(`${j} brotli pre-load failed, will rely on DecompressionStream:`,e)}await G(t.manifestUrl,t.toolVersions),U({type:`booted`})}catch(e){U({type:`bootError`,error:e instanceof Error?e.message:String(e)})}break;case`run`:K(t.id,t.tool,t.argv,t.options);break;case`stdin`:t.id===0&&W.pushByte(t.byte);break;case`getFile`:if(!z){U({type:`getFileResult`,id:t.id,data:null});break}try{let e=await z.fetchFile(t.path);if(e){let n=new Uint8Array(e);U({type:`getFileResult`,id:t.id,data:n},[n.buffer])}else U({type:`getFileResult`,id:t.id,data:null})}catch{U({type:`getFileResult`,id:t.id,data:null})}break;case`writeFile`:if(!z){U({type:`writeFileResult`,id:t.id,ok:!1,error:`Not booted`});break}try{await z.overlay.writeFile(t.path,t.data),U({type:`writeFileResult`,id:t.id,ok:!0})}catch(e){U({type:`writeFileResult`,id:t.id,ok:!1,error:String(e)})}break;case`listDir`:if(!z){U({type:`listDirResult`,id:t.id,entries:[]});break}try{let e=await z.overlay.readdir(t.path);U({type:`listDirResult`,id:t.id,entries:e})}catch{U({type:`listDirResult`,id:t.id,entries:[]})}break;case`resetVfs`:if(!z){U({type:`resetVfsResult`,id:t.id,ok:!1,error:`Not booted`});break}try{console.log(`${j} ===== VFS RESET START =====`);let e=performance.now();await z.overlay.clearMount(`/tmp`),await z.overlay.mkdir(`/tmp`),await z.overlay.clearMount(`/home`),await z.overlay.mkdir(`/home`),await z.overlay.mkdir(`/home/user`),console.log(`${j} ===== VFS RESET COMPLETE in ${(performance.now()-e).toFixed(1)}ms =====`),U({type:`resetVfsResult`,id:t.id,ok:!0})}catch(e){console.error(`${j} VFS reset failed:`,e),U({type:`resetVfsResult`,id:t.id,ok:!1,error:String(e)})}}},console.log(`${j} Worker script loaded, waiting for boot message...`)})();