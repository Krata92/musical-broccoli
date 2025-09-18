pw-run:
	@echo "Running tests in docker"
	docker build -t playwright-tests .
	docker run -it --rm --ipc=host --net=host \
		-v "$$(pwd):/app" playwright-tests npx playwright test --project=API

pw-run-flakiness:
	@echo "Running flakiness test in docker"
	docker build -t playwright-tests .
	docker run -it --rm --ipc=host --net=host \
		-v "$$(pwd):/app" playwright-tests npx playwright test --project=API --repeat-each=10

pw-open:
	@echo "Opening tests in docker"
	docker build -t playwright-tests .
	docker run -it --rm --ipc=host --net=host \
		-v "$$(pwd):/app" playwright-tests /bin/bash

prettier:
	@echo "Running prettier"
	npx prettier . --write