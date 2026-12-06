"use strict";

var assert = require("assert");
var fs = require("fs");
var os = require("os");
var path = require("path");
var spawnSync = require("child_process").spawnSync;
var root = process.cwd();
var dir = fs.mkdtempSync(path.join(os.tmpdir(), "grunt-{clean}-"));
try {
  ["Gruntfile.js", "tiny-pubsub.jquery.json"].forEach(function(name) {
    fs.copyFileSync(path.join(root, name), path.join(dir, name));
  });
  fs.symlinkSync(path.join(root, "node_modules"), path.join(dir, "node_modules"), "dir");
  fs.mkdirSync(path.join(dir, "dist", "nested"), { recursive: true });
  fs.writeFileSync(path.join(dir, "dist", "nested", "generated.js"), "generated");
  fs.writeFileSync(path.join(dir, "keep.txt"), "keep");
  function runClean() {
    var result = spawnSync(process.execPath, [require.resolve("grunt/bin/grunt"), "clean:src"], { cwd: dir, encoding: "utf8" });
    assert.strictEqual(result.status, 0, result.stdout + result.stderr);
    assert.strictEqual(fs.existsSync(path.join(dir, "dist")), false);
    assert.strictEqual(fs.readFileSync(path.join(dir, "keep.txt"), "utf8"), "keep");
  }
  runClean();
  runClean();
} finally {
  fs.rmSync(dir, { recursive: true, force: true });
}
