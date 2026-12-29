let test = ["x", "y", "z"];

for (let i = 0; i < test.length; i++) {
  console.log(test[i]);
}
for (let i of test) {
  console.log(test);
}
//ddomt know abt no of iterations
let retries = 3;
while (retries > 0) {
  console.log("no of retries");
  retries--;
}
