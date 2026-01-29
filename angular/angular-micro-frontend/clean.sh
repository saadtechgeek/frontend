#!/bin/bash
# Bash script to clean all node_modules and build artifacts

echo "Cleaning Angular Microfrontend Project..."

# Clean root
echo -e "\nCleaning root..."
rm -rf node_modules package-lock.json
echo "  ✓ Cleaned root"

# Clean shell
echo -e "\nCleaning shell..."
rm -rf shell/node_modules shell/dist shell/.angular shell/package-lock.json
echo "  ✓ Cleaned shell"

# Clean sales-mfe
echo -e "\nCleaning sales-mfe..."
rm -rf sales-mfe/node_modules sales-mfe/dist sales-mfe/.angular sales-mfe/package-lock.json
echo "  ✓ Cleaned sales-mfe"

# Clean order-mfe
echo -e "\nCleaning order-mfe..."
rm -rf order-mfe/node_modules order-mfe/dist order-mfe/.angular order-mfe/package-lock.json
echo "  ✓ Cleaned order-mfe"

echo -e "\n✨ Clean complete!"
echo -e "\nTo reinstall dependencies, run: npm run install:all"
