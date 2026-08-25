export interface BuildSummary {
  runId: string;
  tests: Record<string, string>;
}

export interface FlakyResult {
  counts: {
    flaky: number;
    failing: number;
    total: number;
  };
  flaky: string[];
  summary?: string;
}

export async function analyzeFlaky(
  prev: BuildSummary,
  curr: BuildSummary,
  hasApiKey: boolean
): Promise<FlakyResult> {
  const flaky: string[] = [];
  let failingCount = 0;
  let totalCount = 0;

  for (const [title, currStatus] of Object.entries(curr.tests)) {
    totalCount++;
    const prevStatus = prev.tests[title];
    if (currStatus === 'failed' || currStatus === 'timedOut') {
      failingCount++;
    }
    // A test is flaky if its status changed between runs (e.g. from failed to passed, or passed to failed)
    if (prevStatus && prevStatus !== currStatus) {
      flaky.push(title);
    }
  }

  let summary = `Flaky analyzer compared build ${prev.runId} with build ${curr.runId}.`;
  if (flaky.length > 0) {
    summary += ` Found ${flaky.length} tests with inconsistent results across runs.`;
  } else {
    summary += ` All test results were consistent.`;
  }

  return {
    counts: {
      flaky: flaky.length,
      failing: failingCount,
      total: totalCount
    },
    flaky,
    summary
  };
}
