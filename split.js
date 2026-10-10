const fs = require('fs');

try {
  const content = fs.readFileSync('./components/TheMandate.tsx', 'utf-8');
  const lines = content.split('\n');

  const arrowRight = lines.slice(5, 11).join('\n'); // lines 6-11
  const ledgerSection = lines.slice(177, 677).join('\n'); // lines 178-677

  const newLedgerContent = `'use client';\n\nimport React from 'react';\n\n${arrowRight}\n\nexport default function StructureLedger() {\n  return (\n${ledgerSection}\n  );\n}\n`;
  fs.writeFileSync('./components/StructureLedger.tsx', newLedgerContent);

  let newMandateContent = content.replace(arrowRight + '\n\n', '');
  newMandateContent = newMandateContent.replace(
    "import Image from 'next/image';\n",
    "import Image from 'next/image';\nimport StructureLedger from './StructureLedger';\n"
  );
  
  // Replace the ledger section with the component call
  newMandateContent = newMandateContent.replace(ledgerSection, '          <StructureLedger />');

  fs.writeFileSync('./components/TheMandate.tsx', newMandateContent);
  console.log('Successfully split TheMandate.tsx');
} catch (error) {
  console.error('Error during split:', error);
}
