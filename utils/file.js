import fs from "fs";

const file = "./data.json"

export function readData() {
  return JSON.parse(fs.readFileSync(file, "utf-8"))
}

export function writeData(data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2))
}
