#!/bin/bash

source ./constants.sh

cd $DOCKER_HOME

echo "########################   Stopping the UAT Core Containers  ###################################"
echo "Current Directory: $(pwd)"

docker-compose -p uat-app --env-file .env.uat -f docker-compose-app.yml down

echo "########################   List of UAT Network  ###################################"
docker network ls
echo "########################   End of UAT Network List  ###################################"

echo ""
echo "########################   Stopped UAT API Core Containers  ###################################"

cd $STARTUPSCRIPTS_HOME

docker ps
