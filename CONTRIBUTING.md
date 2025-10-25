# Contributing to ChainCred

Thank you for your interest in contributing to ChainCred! 🎉

## 🤝 How to Contribute

### Reporting Bugs

If you find a bug, please create an issue with:
- Clear description of the problem
- Steps to reproduce
- Expected vs actual behavior
- Screenshots (if applicable)
- Environment details (browser, OS, wallet version)

### Suggesting Features

We welcome feature suggestions! Please:
- Check existing issues first
- Provide clear use case
- Explain benefits to users
- Consider implementation complexity

### Pull Requests

1. **Fork the repository**
   ```bash
   git clone https://github.com/yourusername/chaincred.git
   cd chaincred
   ```

2. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Follow existing code style
   - Add comments for complex logic
   - Update documentation if needed

4. **Test your changes**
   ```bash
   npm run dev  # Test locally
   npm run build  # Ensure it builds
   npm run lint  # Check for linting errors
   ```

5. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add amazing feature"
   ```

   Use conventional commits:
   - `feat:` new feature
   - `fix:` bug fix
   - `docs:` documentation
   - `style:` formatting
   - `refactor:` code restructuring
   - `test:` adding tests
   - `chore:` maintenance

6. **Push and create PR**
   ```bash
   git push origin feature/your-feature-name
   ```
   Then create a pull request on GitHub.

## 📝 Code Style

### TypeScript/React
- Use TypeScript for all new files
- Functional components with hooks
- Props interface for all components
- Meaningful variable names

### Move (Smart Contracts)
- Follow [Sui Move conventions](https://docs.sui.io/build/move)
- Add comprehensive comments
- Write tests for all functions
- Handle errors gracefully

### CSS/Styling
- Use Tailwind CSS classes
- Follow existing design system
- Maintain glassmorphism aesthetic
- Ensure responsive design

## 🧪 Testing

### Frontend Testing
```bash
npm run dev  # Manual testing
```

### Smart Contract Testing
```bash
cd move
sui move test
```

## 📚 Documentation

When adding features:
- Update README.md
- Add JSDoc comments to functions
- Update DEPLOYMENT.md if needed
- Add examples for complex features

## 🔍 Code Review Process

1. Maintainers review all PRs
2. Feedback may be requested
3. CI checks must pass
4. Approval from at least 1 maintainer
5. Merge to main branch

## 🎯 Priority Areas

We're especially interested in:
- [ ] Performance optimizations
- [ ] Mobile responsiveness improvements
- [ ] Accessibility enhancements
- [ ] Smart contract optimizations
- [ ] Documentation improvements
- [ ] Test coverage
- [ ] Internationalization (i18n)

## ❓ Questions?

- Open a discussion on GitHub
- Join our Discord community
- Check existing documentation

## 📜 License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for making ChainCred better! 🚀

