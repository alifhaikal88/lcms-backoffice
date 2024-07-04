#!/bin/bash
git pull
rm -rf dist
node --max-old-space-size=4096 ./node_modules/@angular/cli/bin/ng build --configuration do
echo "FINANCE FRONTEND COMPLETED!"
cp -r dist/diamond-ng/* /var/www/html
