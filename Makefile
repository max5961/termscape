LOG_FILE := console.log
DEV := ./dev/
DEV_ENTRY := ./dev/.build/dev/main.js
SNAPSHOTS := ./snapshots/
SNAPSHOTS_ENTRY := ./snapshots/.build/snapshots/snapshot.run.js

DEV_FILES := $(shell find src $(DEV) -name '*.build' -prune -o -type f -print)
SNAPSHOT_FILES := $(shell find src $(SNAPSHOTS) -name '*.build' -prune -o -name '*.actual' -prune -o -type f -print)

.PHONY: log dev

log:
	touch $(LOG_FILE); tail --follow $(LOG_FILE)

$(DEV_ENTRY): $(DEV_FILES)
	npx tsc -p $(DEV)

$(SNAPSHOTS_ENTRY): $(SNAPSHOT_FILES)
	npx tsc -p $(SNAPSHOTS)

dev: $(DEV_ENTRY)
	node $(DEV_ENTRY)

snapshots-create: $(SNAPSHOTS_ENTRY)
	node $(SNAPSHOTS_ENTRY) --create

snapshots-test: $(SNAPSHOTS_ENTRY)
	node $(SNAPSHOTS_ENTRY) --test

snapshots-test-watch:
	npx tsc-watch -p $(SNAPSHOTS) --onSuccess 'node $(SNAPSHOTS_ENTRY) --test'

snapshots-sync: $(SNAPSHOTS_ENTRY)
	node $(SNAPSHOTS_ENTRY) --sync

snapshots-refresh: $(SNAPSHOTS_ENTRY)
	node $(SNAPSHOTS_ENTRY) --refresh

snapshots-inspect: $(SNAPSHOTS_ENTRY)
	node $(SNAPSHOTS_ENTRY)

test: $(SNAPSHOT_FILES)
	npx vitest --run
	make snapshots-test
