#!/usr/bin/env bash

# setup a simple dev/ folder with templates for sandboxing and snapshot testing

overwrite_check() {
    if [[ -d "dev" ]]; then
        read -rp "  dev/ already exists. Overwrite existing files? [type YES]: " answer

        if [[ $answer != "YES" ]]; then
            echo "  setup cancelled"
            exit 1
        else
            echo "  Overwriting existing dev/ files..."
        fi
    fi
}

main() {
    echo "  Setting up snapshots/ folder"
    cp -r scripts/snapshots-template/* snapshots/.

    overwrite_check
    echo "  Creating dev/ folder..."
    rm -rf dev
    cp -r scripts/dev-template dev
    echo "  dev/ folder created"
    echo "  Run with: npm run dev"


    exit "$?"
}

main
