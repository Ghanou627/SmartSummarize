import { execSync } from 'child_process';
import { existsSync } from 'fs';

console.log('📦 Packaging SmartSummarize extension...');

// Check if dist directory exists
if (!existsSync('dist')) {
  console.error('❌ dist/ directory not found. Run "npm run build" first.');
  process.exit(1);
}

// Create build.zip
try {
  execSync('cd dist && zip -r ../build.zip . && cd ..', { stdio: 'inherit' });
  console.log('✓ Extension packaged as build.zip');
} catch (error) {
  console.error('❌ Failed to create build.zip');
  process.exit(1);
}

