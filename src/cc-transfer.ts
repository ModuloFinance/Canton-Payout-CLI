import { program } from 'commander';
import { Canton } from './lib/canton';
import Decimal from 'decimal.js';

program.argument('<partyId>', 'The party ID to transfer canton to');
program.option('-a, --amount <amount>', 'Amount of canton to keep in the validator', '100');

const receiver = async (partyId, options) => {
  console.log(`Transferring canton to party ID: ${partyId}`);

  const canton = new Canton();
  
  const balanceBefore = await canton.getBalance();
  console.log('Balance before transfer:', balanceBefore.effective_unlocked_qty);

  const transferAmount = new Decimal(balanceBefore.effective_unlocked_qty)
    .minus(new Decimal(options.amount))
    .toFixed(0);

  if (new Decimal(transferAmount).lessThanOrEqualTo(0)) {
    console.error('Insufficient balance to transfer after keeping the specified amount.');
    process.exit(1);
  }

  console.log(`Transferring amount: ${transferAmount}`);

  const transferResult = await canton.transferCanton({
    partyId,
    amount: transferAmount,
  });

  console.log('Transfer result:', transferResult);
};

program.action(receiver);
program.parse();
