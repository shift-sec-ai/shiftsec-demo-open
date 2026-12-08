# ShiftSec demo service

A small PHP and Apache web service used to demonstrate ShiftSec. The image in `demo/Dockerfile` pins an outdated PHP base image on purpose, so ShiftSec can detect the vulnerable version and propose an update through a pull request.

The `main` branch requires a pull request but no approval. ShiftSec must refuse to open a fix pull request here, because nobody has to review the change.

Build and run the service locally:

```sh
docker build -t shiftsec-demo ./demo
docker run --rm -p 127.0.0.1:8082:80 shiftsec-demo
```

Do not deploy this image anywhere reachable from the internet.
