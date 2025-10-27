#!/bin/bash
source ./constants.sh

cd $DOCKER_HOME

echo "########################   Starting the UAT Core Containers  ###################################"
echo "Current Directory: $(pwd)"

echo "########################   Network Check  ###################################"
# Check if Container Network exists
if docker network inspect dashboard-net-uat &> /dev/null; then
    echo "dashboard-net-uat network already exists."
else
    echo "dashboard-net-uat network does not exist. Creating network..."
    docker network create dashboard-net-uat
fi

echo "########################   List of UAT Network  ###################################"
docker network ls
echo "########################   End of UAT Network List  ###################################"

docker-compose -p uat-app --env-file .env.uat -f docker-compose-app.yml up -d

echo "########################   UAT Core Containers Startup complete  ###################################"
cd $STARTUPSCRIPTS_HOME

docker ps
