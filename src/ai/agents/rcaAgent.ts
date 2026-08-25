export interface RcaVerdict {
  severity: string;
  priority: string;
  rootCause: string;
  fixes: string[];
}

export interface FailureInput {
  title: string;
  file: string;
  error: string;
  stack?: string;
}

export async function analyzeFailure(input: FailureInput): Promise<RcaVerdict> {
  // Determine severity and root cause based on error messages
  const errLower = input.error.toLowerCase();
  let severity = 'Medium';
  let priority = 'Medium';
  let rootCause = 'An assertion or execution error occurred during the test run.';
  let fixes = ['Review the test execution logs and screenshot.', 'Double check if the selector or element state has changed.'];

  if (errLower.includes('timeout') || errLower.includes('timed out')) {
    severity = 'High';
    priority = 'High';
    rootCause = 'The test execution timed out. The target element or page state was not reached within the timeout limit.';
    fixes = [
      'Increase the step or action timeout limit.',
      'Verify if the backend service is running slowly or responding with high latency.',
      'Check if the element exists under a different selector.'
    ];
  } else if (errLower.includes('not found') || errLower.includes('unable to locate') || errLower.includes('locator.click: visible')) {
    severity = 'High';
    priority = 'High';
    rootCause = 'Target element locator was not found in the DOM or was not visible/interactive.';
    fixes = [
      'Verify the selector is correct and unique.',
      'Add a wait for the element to become visible or stable before interacting.',
      'Verify if there is any UI changes or loading spinner blocking the element.'
    ];
  } else if (errLower.includes('expect') || errLower.includes('assert') || errLower.includes('equal')) {
    severity = 'Medium';
    priority = 'High';
    rootCause = 'An expectation or assertion in the test code failed.';
    fixes = [
      'Validate if the expected value matches the business requirements.',
      'Check if the actual application state is returning incorrect data.'
    ];
  }

  return {
    severity,
    priority,
    rootCause,
    fixes
  };
}
