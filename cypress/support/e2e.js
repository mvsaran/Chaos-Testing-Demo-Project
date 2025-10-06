import './commands'
import 'cypress-mochawesome-reporter/register'
Cypress.on('window:before:load', (win) => {
  const origConsoleError = win.console.error;
  win.console.error = function (...args) {
    origConsoleError.apply(win.console, args);
    console.log('BrowserError:', ...args);
  };
});