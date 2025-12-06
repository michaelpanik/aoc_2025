#!/bin/bash
COOKIE="53616c7465645f5fc399e2e0cba22325ae59126812ce11711ababec1e0b76e6557476bfc2bf94e19854378d61812a7023d84d5dcab5b7ae438bab29e9fff25b6"
DAY=$(date +%d | sed 's/^0*//')
URL="https://adventofcode.com/2025/day/$DAY"
INPUT_URL="https://adventofcode.com/2025/day/$DAY/input"
NEW_FILE="src/day_$DAY.js"
NEW_INPUT="input/day_$DAY.txt"

DESC=$(curl -s $URL | htmlq --text 'article.day-desc')

# Write the description to the top of the new js file
echo "/*" > $NEW_FILE
echo "$DESC" >> $NEW_FILE
echo "*/" >> $NEW_FILE
echo "const input_file = '$NEW_INPUT'" >> $NEW_FILE
cat scripts/template.js >> $NEW_FILE

curl --cookie "session=$COOKIE" -s $INPUT_URL > $NEW_INPUT