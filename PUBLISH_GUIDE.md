# 📦 Publishing Guide for Auth-UI Package

This guide will help you publish your `chandra_mohan_chauhan/auth-ui` package to npm.

## 🚀 Pre-Publishing Checklist

### 1. **Verify Package Configuration**

```bash
# Check your package.json
cat package.json

# Verify build works
npm run build

# Test the package locally
npm run storybook
```

### 2. **Update Package Version**

```bash
# For patch updates (bug fixes)
npm version patch

# For minor updates (new features)
npm version minor

# For major updates (breaking changes)
npm version major
```

### 3. **Test Package Locally**

```bash
# Create a test project
mkdir test-auth-ui
cd test-auth-ui
npm init -y

# Install your package locally
npm install /path/to/your/auth-ui

# Test import
echo "import { Login } from 'chandra_mohan_chauhan/auth-ui';" > test.js
```

## 📋 Publishing Steps

### Step 1: Login to npm

```bash
# Login to npm (create account at npmjs.com if needed)
npm login

# Verify you're logged in
npm whoami
```

### Step 2: Check Package Name Availability

```bash
# Check if package name is available
npm view chandra_mohan_chauhan/auth-ui

# If it returns 404, the name is available
# If it returns package info, the name is taken
```

### Step 3: Final Build and Test

```bash
# Clean and rebuild
npm run clean
npm run build

# Verify dist folder contents
ls -la dist/
```

### Step 4: Publish to npm

```bash
# Publish the package
npm publish

# For scoped packages, you might need:
npm publish --access public
```

## 🔧 Package Configuration

Your current `package.json` should have:

```json
{
  "name": "chandra_mohan_chauhan/auth-ui",
  "version": "1.0.0",
  "main": "dist/index.js",
  "module": "dist/index.mjs",
  "types": "dist/index.d.ts",
  "files": ["dist", "README.md", "LICENSE"],
  "peerDependencies": {
    "react": ">=16.8.0",
    "react-dom": ">=16.8.0"
  }
}
```

## 📁 Files Included in Package

The following files will be included in your published package:

- `dist/` - Built JavaScript, CSS, and TypeScript definitions
- `README.md` - Documentation
- `LICENSE` - MIT License

## 🎯 Usage After Publishing

Once published, users can install your package:

```bash
npm install chandra_mohan_chauhan/auth-ui
```

And use it in their projects:

```tsx
import { Login, Register, ForgotPassword } from "chandra_mohan_chauhan/auth-ui";
import "chandra_mohan_chauhan/auth-ui/dist/styles.css";

// Use the components
<Login authAdapter={myAuthAdapter} />;
```

## 🔄 Updating the Package

For future updates:

1. Make your changes
2. Update version: `npm version patch|minor|major`
3. Build: `npm run build`
4. Publish: `npm publish`

## 🐛 Troubleshooting

### Common Issues:

1. **Package name already exists**

   - Change the name in `package.json`
   - Or use a different scope

2. **Build fails**

   - Check TypeScript errors: `npm run type-check`
   - Verify all dependencies are installed

3. **Publish fails**

   - Ensure you're logged in: `npm whoami`
   - Check if you have permission to publish to the scope

4. **Package not found after publishing**
   - Wait a few minutes for npm to update
   - Check the package page on npmjs.com

## 📊 Package Analytics

After publishing, you can:

- View download stats on npmjs.com
- Set up GitHub Actions for automated publishing
- Add badges to your README

## 🎉 Success!

Once published, your package will be available at:
https://www.npmjs.com/package/chandra_mohan_chauhan/auth-ui

Users can install it with:

```bash
npm install chandra_mohan_chauhan/auth-ui
```

## 📝 Next Steps

1. **Create a GitHub repository** for the package
2. **Set up CI/CD** for automated testing and publishing
3. **Add more examples** and documentation
4. **Create a demo website** showcasing the components
5. **Gather feedback** from the community

Happy publishing! 🚀
