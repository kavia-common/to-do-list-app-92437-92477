#!/bin/bash
cd /home/kavia/workspace/code-generation/to-do-list-app-92437-92477/Frontend
npm run build
EXIT_CODE=$?
if [ $EXIT_CODE -ne 0 ]; then
   exit 1
fi

