IMAGE_NAME ?= node-typescript-boilerplate
PORT ?= 3000

.PHONY: dev build run start

# make dev - build image (if needed) and start dev server with hot reload
dev:
	docker compose up --build

# make build - build the production image
build:
	docker build -t $(IMAGE_NAME) .

# make run - run the already-built image
run:
	docker run --rm -p $(PORT):$(PORT) --env-file .env -e PORT=$(PORT) -e NODE_ENV=production $(IMAGE_NAME)

# make start - build and then run the image
start: build run


