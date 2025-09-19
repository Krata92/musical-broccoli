pw-run-all:
	@echo "Running tests in docker"
	docker build -t playwright-tests .
	docker run -it --rm --ipc=host --net=host \
		-v "$$(pwd):/app" playwright-tests npx playwright test --project=api --project=ui

pw-run-api:
	@echo "Running tests in docker"
	docker build -t playwright-tests .
	docker run -it --rm --ipc=host --net=host \
		-v "$$(pwd):/app" playwright-tests npx playwright test --project=api

pw-run-ui:
	@echo "Running tests in docker"
	docker build -t playwright-tests .
	docker run -it --rm --ipc=host --net=host \
		-v "$$(pwd):/app" playwright-tests npx playwright test --project=ui

pw-update-snapshots:
	@echo "Updating snapshots in docker"
	docker build -t playwright-tests .
	docker run -it --rm --ipc=host --net=host \
		-v "$$(pwd):/app" playwright-tests npx playwright test --project=ui --update-snapshots

pw-run-flakiness:
	@echo "Running flakiness test in docker"
	docker build -t playwright-tests .
	docker run -it --rm --ipc=host --net=host \
		-v "$$(pwd):/app" playwright-tests npx playwright test --project=API --project=ui --repeat-each=10

pw-open:
	@echo "Opening tests in docker"
	docker build -t playwright-tests .
	docker run -it --rm --ipc=host --net=host \
		-v "$$(pwd):/app" playwright-tests /bin/bash

prettier:
	@echo "Running prettier"
	npx prettier . --write