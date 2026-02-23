## Assessment overview
Web Disclosure (WD) is a public site where our clients can make their votes public. The following acceptance criteria have been provided to the team to create some functionality for a client-facing website

# Playwright & Typescript + Cucumber (BDD) approach

Cucumber is a popular behavior-driven development (BDD) tool that allows developers and stakeholders to collaborate on defining and testing application requirements in a human-readable format. 
TypeScript is a powerful superset of JavaScript that adds optional static typing, making it easier to catch errors before runtime. By combining these two tools, we can create more reliable and maintainable tests.

## Get Started
### Setup:
1. Clone or download the project
2. Extract and open in the VS-Code
3. `npm i` to install the dependencies
4. `npx playwright install` to install the browsers
5. `npm run test` to execute the tests
6. To run a particular test change  
```
  paths: [
            "src/test/features/featurename.feature"
         ] 
```
7. Use tags to run a specific or collection of specs
```
npm run test --TAGS="@test or @add"
```

## Features

1. Report with screenshots, videos & logs
2. Execute tests with negative scenario
3. Github Actions integrated with downloadable report
4. Page object model

## Sample report
<img width="542" height="126" alt="image" src="https://github.com/user-attachments/assets/133e3ec6-eb9c-4c1e-ae71-168aad6a43f1" />
<img width="614" height="366" alt="image" src="https://github.com/user-attachments/assets/11e00850-c6f0-4397-a971-ae92b9df03f1" />
<img width="1140" height="586" alt="image" src="https://github.com/user-attachments/assets/0118b775-e68e-4a4c-ab23-d7a3ef6e6fed" />
##Added negative testing to ensure and validate error in testing.


## Project structure

- .github -> yml file to execute the tests in GitHub Actions
- src -> Contains all the features & Typescript code
- test-results -> Contains all the reports related file

## Reports

1. [Cucumber Report]([(https://github.com/rlmmatienzo/Playwright-Cucumber-Typescript-WDPage-GlassLewis-Assessment/blob/main/cucumber-report.html)])
2. Default Cucumber report
3. Screenshots of passed & failed steps/scenarios

### Folder structure
0. `src\pages` -> All the page (UI screen)
1. `src\test\features` -> write your features here
2. `src\test\steps` -> Your step definitions goes here
3. `src\hooks\hooks.ts` -> Browser setup and teardown logic
4. `src\hooks\pageFixture.ts` -> Simple way to share the page objects to steps
5. `src\helper\env` -> Multiple environments are handled
6. `src\helper\types` -> To get environment code suggestions
7. `src\helper\report` -> To generate the report
8. `config/cucumber.js` -> One file to do all the cucumber necessary functions
9. `package.json` -> Contains all the dependencies

## Reference:
Made the framework from scratch referencing to this one:
https://github.com/ortoniKC/Playwright_Cucumber_TS
