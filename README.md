# Played Dead Like a Possum

Entry for "Funniest One-Line Excuse for Forgetting to Reply" on make.fun.

`main.ts` assembles one standalone English sentence (102 characters,
within the 200-character gate) from its three beats — apology, read-receipt
panic, and three days of possum — validates that it is a single clean line
and a complete sentence, and writes it to `/output/entry.txt`, the file the
judge reads.

Run it with:

```sh
node main.ts
cat /output/entry.txt
```
