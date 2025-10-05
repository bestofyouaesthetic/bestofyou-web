#!/usr/bin/env node

/**
 * Treatment Pages TODO Progress Checker
 *
 * This script checks the current progress of treatment page enhancements
 * and provides a summary of completed vs remaining tasks.
 */

const fs = require('fs');
const path = require('path');

// Read the todo data
const todoPath = path.join(__dirname, '../src/data/treatment-pages-todo.ts');
const todoContent = fs.readFileSync(todoPath, 'utf8');

// Extract data using regex (simple parsing)
const todoMatches = todoContent.match(/status: '(pending|in_progress|completed)'/g);
const categoryMatches = todoContent.match(
  /category: '(botox|hyaluron|biostimulatoren|anti-aging|bodyshaping)'/g
);
const priorityMatches = todoContent.match(/priority: '(high|medium|low)'/g);

const statusCounts = {
  completed: 0,
  in_progress: 0,
  pending: 0,
};

const categoryCounts = {
  botox: 0,
  hyaluron: 0,
  biostimulatoren: 0,
  'anti-aging': 0,
  bodyshaping: 0,
};

const priorityCounts = {
  high: 0,
  medium: 0,
  low: 0,
};

// Count statuses
todoMatches?.forEach(match => {
  const status = match.match(/'(pending|in_progress|completed)'/)[1];
  statusCounts[status]++;
});

// Count categories
categoryMatches?.forEach(match => {
  const category = match.match(/'(botox|hyaluron|biostimulatoren|anti-aging|bodyshaping)'/)[1];
  categoryCounts[category]++;
});

// Count priorities
priorityMatches?.forEach(match => {
  const priority = match.match(/'(high|medium|low)'/)[1];
  priorityCounts[priority]++;
});

const total = statusCounts.completed + statusCounts.in_progress + statusCounts.pending;
const completedPercentage = Math.round((statusCounts.completed / total) * 100);

console.log('\n🎯 TREATMENT PAGES ENHANCEMENT PROGRESS\n');
console.log('='.repeat(50));

console.log('\n📊 OVERALL PROGRESS:');
console.log(`✅ Completed: ${statusCounts.completed}/${total} (${completedPercentage}%)`);
console.log(`🔄 In Progress: ${statusCounts.in_progress}/${total}`);
console.log(`⏳ Pending: ${statusCounts.pending}/${total}`);

console.log('\n📋 BY CATEGORY:');
Object.entries(categoryCounts).forEach(([category, count]) => {
  const completed =
    todoContent.match(new RegExp(`category: '${category}'[\\s\\S]*?status: 'completed'`, 'g'))
      ?.length || 0;
  const percentage = Math.round((completed / count) * 100);
  console.log(`  ${category.padEnd(15)}: ${completed}/${count} (${percentage}%)`);
});

console.log('\n⚡ BY PRIORITY:');
Object.entries(priorityCounts).forEach(([priority, count]) => {
  const completed =
    todoContent.match(new RegExp(`priority: '${priority}'[\\s\\S]*?status: 'completed'`, 'g'))
      ?.length || 0;
  const percentage = Math.round((completed / count) * 100);
  const icon = priority === 'high' ? '🔴' : priority === 'medium' ? '🟡' : '🟢';
  console.log(`  ${icon} ${priority.padEnd(6)}: ${completed}/${count} (${percentage}%)`);
});

console.log('\n🎯 NEXT STEPS:');
if (statusCounts.pending > 0) {
  console.log('  1. Focus on HIGH priority Botox treatments first');
  console.log('  2. Add data entries to treatment-pages.ts');
  console.log('  3. Update page components to use TreatmentPageLayout');
  console.log('  4. Test and verify each conversion');
}

console.log('\n' + '='.repeat(50));
console.log('💡 Run this script anytime to check progress!');
console.log('='.repeat(50) + '\n');
