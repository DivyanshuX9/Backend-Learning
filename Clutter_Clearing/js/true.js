import fs from "fs/promises"; // use promise-based API
import fsn from "fs";
import path from "path";


const basepath = "C:\\webdeb\\Backend_learning\\Clutter_clearing";

let files = await fs.readdir(basepath);

for (const items of files) {
  let ext = items.split(".")[items.split(".").length - 1];
if(ext!='js' || ext!="json"){

  if (fsn.existsSync(path.join(basepath,ext))) {
    fs.rename(path.join(basepath,items), path.join( basepath,ext,items))
  } else {
    fs.mkdir(ext);
  }
}
}
