# six-notes

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.2.10.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

## Docker Deployment

This project includes a Dockerfile for building and running the application in a production environment:

```bash
# Build the Docker image
docker build -t six-notes:latest .

# Run the container
docker run -p 8080:80 six-notes:latest
```

After running these commands, the application will be available at `http://localhost:8080/`.

## Kubernetes Deployment

For deploying to a Kubernetes cluster, configuration files are provided in the `k8s/` directory:

- `deployment.yaml`: Defines the deployment with replicas and resource limits
- `service.yaml`: Exposes the application within the cluster
- `ingress.yaml`: Configures external access to the application

See the [Kubernetes deployment README](k8s/README.md) for detailed instructions on deploying to Kubernetes.
