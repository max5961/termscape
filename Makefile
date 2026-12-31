LOG_FILE := console.log
DIST := dist

DEV := dev/
DEV_BUILD := $(DEV).build/
DEV_ENTRY := $(DEV_BUILD)$(DEV)main.js

SNAPSHOTS := snapshots/
SNAPSHOTS_BUILD := $(SNAPSHOTS).build/
SNAPSHOTS_ENTRY := $(SNAPSHOTS_BUILD)$(SNAPSHOTS)snapshot.run.js

DEV_FILES := $(shell find src $(DEV) -name '*.build' -prune -o -print)
SNAPSHOT_FILES := $(shell find src $(SNAPSHOTS) -name '*.build' -prune -o -name 'frames' -prune -o -print)

.PHONY: log dist dev test snapshots-create snapshots-test snapshots-test-watch \
	snapshots-sync snapshots-refresh snapshots-inspect

log:
	touch $(LOG_FILE); tail --follow $(LOG_FILE)

dist:
	rm -rf $(DIST)
	npx tsc

$(DEV_ENTRY): $(DEV_FILES)
	rm -rf $(DEV_BUILD)
	npx tsc -p $(DEV)

$(SNAPSHOTS_ENTRY): $(SNAPSHOT_FILES)
	rm -rf $(SNAPSHOTS_BUILD)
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

test:
	npx vitest --run
	$(MAKE) snapshots-test
