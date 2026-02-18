# Migration Guide: Upgrading to Khadem 2.0.0

## Overview

Khadem 2.0.0 is a major release that includes a complete rewrite of the framework. This guide will help you migrate your existing Khadem 1.x applications to version 2.0.0.

## Breaking Changes

### 1. Framework Architecture
- **Complete Rewrite**: The entire framework has been rewritten with improved architecture.
- **API Changes**: Many APIs have changed. Review your code for compatibility.

### 2. Configuration
- Update your configuration files to match the new structure.
- Check `config/` directory for changes.

### 3. Models and ORM
- ORM has been enhanced with new features.
- Check for changes in model definitions and relationships.

### 4. Routing
- Routing system has been optimized.
- Update route definitions if necessary.

### 5. Middleware
- Middleware pipeline has been optimized.
- Ensure your custom middleware is compatible.

## Migration Steps

1. **Backup Your Code**: Create a backup of your current application.

2. **Update Dependencies**:
   ```yaml
   dependencies:
     khadem: ^2.0.0
   ```

3. **Update Configuration**:
   - Review and update all configuration files in `config/`.
   - Check for new required configurations.

4. **Update Models**:
   - Review model classes for API changes.
   - Update relationships and traits.

5. **Update Routes**:
   - Check route definitions for compatibility.
   - Update any custom routing logic.

6. **Update Controllers and Services**:
   - Review for API changes.
   - Update imports and method calls.

7. **Test Thoroughly**:
   - Run your test suite.
   - Test all features manually.

8. **Deploy**:
   - Deploy to staging first.
   - Monitor for issues.

## New Features

Khadem 2.0.0 includes many new features:
- Enhanced ORM with traits
- Improved queue system
- Advanced mail support
- Better logging
- Performance optimizations

## Support

If you encounter issues during migration, please:
- Check the documentation at https://khadem-framework.github.io/khadem-docs/
- Open an issue on GitHub
- Join our community for help

## Need Help?

For detailed migration assistance, contact the Khadem team or check the community forums.