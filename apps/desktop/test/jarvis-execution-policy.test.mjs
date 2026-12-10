import assert from "node:assert/strict";
import test from "node:test";
import { register } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
register(pathToFileURL(join(dirname(fileURLToPath(import.meta.url)), "helpers/ts-import-hooks.mjs")));
const {jarvisSessionPolicy}=await import("../electron/main/jarvis/execution-policy.ts");
test("Jarvis defaults retain explicit model, provider, effort and permission choices",()=>{
 const defaults={jarvisEnabled:true,defaultProviderId:"default"};
 assert.deepEqual(jarvisSessionPolicy({},defaults),{providerId:"default",modelId:"gpt-6.1-sol",thinkingLevel:"medium",fastMode:true});
 const result=jarvisSessionPolicy({modelId:"other",thinkingLevel:"high",fastMode:false,providerId:"selected-live-account",permissionMode:"ask"},defaults);
 assert.equal(result.modelId,"other");assert.equal(result.fastMode,false);assert.equal(result.thinkingLevel,"high");
 assert.equal(result.providerId,"selected-live-account");assert.equal(result.permissionMode,"ask");
 const config=jarvisSessionPolicy({mode:"agent",fastMode:false},defaults,false);
 assert.equal(Object.hasOwn(config,"providerId"),false);assert.equal(Object.hasOwn(config,"thinkingLevel"),false);
 assert.equal(Object.hasOwn(config,"modelId"),false);assert.equal(config.fastMode,false);
 const existing={modelId:"other",fastMode:false};assert.equal(jarvisSessionPolicy(existing,{jarvisEnabled:false}),existing);
});

test("Jarvis leaves an explicit local model and provider untouched",()=>{
 const defaults={jarvisEnabled:true,defaultProviderId:"codex"};
 for (const creating of [true,false]) {
  const local={providerId:"basalt",modelId:"Qwen4-35B-A3B",thinkingLevel:"off"};
  assert.equal(jarvisSessionPolicy(local,defaults,creating),local);
  const providerOnly={providerId:"basalt"};
  assert.equal(jarvisSessionPolicy(providerOnly,defaults,creating),providerOnly);
 }
});

test("partial configuration preserves an existing local session identity",()=>{
 const defaults={jarvisEnabled:true,defaultProviderId:"codex"};
 for (const patch of [{permissionMode:"ask"},{thinkingLevel:"high"},{mode:"agent"}]) {
  assert.equal(jarvisSessionPolicy(patch,defaults,false),patch);
 }
});
