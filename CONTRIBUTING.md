# Contributing

## Important notes
Please don't edit files in the `dist` subdirectory as they are generated via grunt. You'll find source code in the `src` subdirectory!

### Code style
Regarding code style like indentation and whitespace, **follow the conventions you see used in the source already.**

### Browser tests
The QUnit tests run in Chrome through Puppeteer. Set `CHROME_BIN` to use an existing Chrome executable when needed. Run `grunt` to build, then `npm test` to test both the source and built plugin. The default fixture is the installed jQuery 3.7.1. To test another version offline, place its authentic `jquery-VERSION.js` in `test/fixtures/` and open a test page with `?jquery=VERSION`. Legacy fixtures are for isolated compatibility testing only and are not shipped or recommended for production.

## Modifying the code
For development, install Node.js 22.23.5 or later in the 22.x series, or a newer supported release and npm. The plugin itself retains its jQuery compatibility requirements.

Test that grunt is installed globally by running `grunt --version` at the command-line.  If grunt isn't installed globally, run `npm install -g grunt` to install the latest version. _You may need to run `sudo npm install -g grunt`._

_Note that in Windows, you may have to run `grunt.cmd` instead of `grunt`._

1. Fork and clone the repo.
1. Run `npm install --engine-strict` to install all dependencies (including grunt).
1. Run `grunt` to grunt this project.

Assuming that you don't see any red, you're ready to go. Just be sure to run `grunt` after making any changes, to ensure that nothing is broken.

## Submitting pull requests

1. Create a new branch, please don't work in your `master` branch directly.
1. Add failing tests for the change you want to make. Run `grunt` to see the tests fail.
1. Fix stuff.
1. Run `grunt` to see if the tests pass. Repeat steps 2-4 until done.
1. Open `test/*.html` unit test file(s) in actual browser to ensure tests pass everywhere.
1. Update the documentation to reflect any changes.
1. Push to your fork and submit a pull request.