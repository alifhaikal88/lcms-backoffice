#!/bin/bash

rm -rf dist
npm run build:do
echo "FINANCE FRONTEND COMPLETED!"
cp -r dist/diamond-ng/* /var/www/html
