import {createHash} from 'node:crypto';
import {copyFileSync,existsSync,lstatSync,mkdirSync,readFileSync,readdirSync,rmSync,writeFileSync} from 'node:fs';
import {basename,dirname,resolve,sep} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {auditCourse} from './audit.mjs';

const root=resolve(fileURLToPath(new URL('..',import.meta.url)));
const rootAssets=['index.html','foundation.html','styles.css','secondary.css','favicon.svg','CURRICULUM.md','SOURCE_NOTES.md'];
const privateParts=new Set(['tmp','test','tests','__tests__','node_modules','.git']);

export function releaseFiles(base=root){
 const files=[...rootAssets,'src/assets/fonts/OFL.txt'];
 function walk(directory){for(const entry of readdirSync(resolve(base,directory),{withFileTypes:true})){
  const path=`${directory}/${entry.name}`;
  if(entry.isSymbolicLink())throw new Error('Refusing to package a symlink: '+path);
  if(entry.isDirectory()){if(!privateParts.has(entry.name.toLowerCase()))walk(path);}
  else if(entry.isFile()&&(entry.name.endsWith('.js')&&!/\.(?:test|spec)\.js$/iu.test(entry.name)||directory==='src/assets/fonts'&&entry.name.endsWith('.ttf')))files.push(path);
 }}walk('src');return [...new Set(files)].sort();
}
export function buildSite(){
 // A failed audit must leave the preceding release untouched.
 const {runtimeFiles,...course}=auditCourse(root),files=releaseFiles(root);
 for(const path of runtimeFiles)if(!files.includes(path))throw new Error('Runtime dependency is outside the release allowlist: '+path);
 for(const path of files){const input=resolve(root,path);if(!existsSync(input)||!lstatSync(input).isFile()||lstatSync(input).isSymbolicLink())throw new Error('Missing or invalid release input: '+path);}
 const output=resolve(root,'dist');
 if(dirname(output)!==root||basename(output)!=='dist'||!output.startsWith(root+sep))throw new Error('Refusing to replace a directory outside the project dist.');
 if(existsSync(output)&&lstatSync(output).isSymbolicLink())throw new Error('Refusing to replace a linked dist directory.');
 rmSync(output,{recursive:true,force:true});mkdirSync(output,{recursive:true});
 for(const file of files){const destination=resolve(output,file);mkdirSync(dirname(destination),{recursive:true});copyFileSync(resolve(root,file),destination);}
 writeFileSync(resolve(output,'.nojekyll'),'','utf8');
 const manifestFiles=[...files,'.nojekyll'].sort().map(path=>{const data=readFileSync(resolve(output,path));return {path,bytes:data.length,sha256:createHash('sha256').update(data).digest('hex')};});
 // The manifest lists every payload file; it cannot contain a hash of itself.
 const release={schemaVersion:1,course,files:manifestFiles};
 writeFileSync(resolve(output,'release.json'),JSON.stringify(release,null,2)+'\n','utf8');
 console.log(`Built ${manifestFiles.length} verified payload files in ${output}; SHA256 manifest: release.json. Both secondary and CEFR foundation routes are included.`);
 return release;
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url)buildSite();
