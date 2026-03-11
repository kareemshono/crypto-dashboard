Architecture Overview

The application follows a component-driven architecture.

Data logic is encapsulated in custom React hooks while UI components remain purely presentational as much as possible.

This separation improves:

- Reusability
- Testability
- Maintainability

WebSocket connections are managed inside hooks to prevent UI components from handling networking logic directly.

State persistence for favorites and recently viewed markets is implemented using localStorage helpers.