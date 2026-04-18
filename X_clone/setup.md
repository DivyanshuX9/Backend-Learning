##how to setup tailwind

Step1: npm install -D tailwindcss
```
npm install -D tailwindcss 
```
```
 npx tailwindcss init
```

Step2: Update tailwind.conf.js file to include this line:

```
content:["*.html"],
```

Step 3: create src/input.css to include:

```
@import "tailwindcss";

@import "tailwindcss/preflight";
@import "tailwindcss/utilities";
@tailwind utilities
```

Step 4: Include the output.css file to your html/js file 

Step 5: Run the following command :

```
npx @tailwindcss/cli -i ./src/input.css -o ./src/output.css --watch 
```