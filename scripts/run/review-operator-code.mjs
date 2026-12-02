import { issueOperatorCode } from "../../src/lib/review-access.mjs";

try {
  // This command is for the operator's local terminal only.
  console.log(await issueOperatorCode(process.env.REVIEW_NOTIFY_SECRET, process.argv[2]));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
