// src/helper/report.ts
import { execSync } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';

const allureResultsDir = 'allure-results';
const allureReportDir = 'allure-report';

// 1. Allure Report Generation
try {
    console.log('Starting Allure Report Generation...');

    // Delete existing report folder to ensure a clean build
    if (fs.existsSync(allureReportDir)) {
        fs.rmSync(allureReportDir, { recursive: true, force: true });
    }

    // Command to generate the static HTML report
    const generateCommand = `npx allure generate ${allureResultsDir} --clean -o ${allureReportDir}`;
    
    execSync(generateCommand, { stdio: 'inherit' });
    
    console.log(`✅ Allure report generated successfully at ./${allureReportDir}`);

    // Optionally, open the report automatically (uncomment if desired)
    // execSync(`npx allure open ${allureReportDir}`, { stdio: 'inherit' });

} catch (error) {
    console.error('❌ Failed to generate Allure report:', error.message);
    process.exit(1);
}

// 2. (Optional) Run old HTML Reporter if needed
// If you still need the 'multiple-cucumber-html-reporter', add its logic here.