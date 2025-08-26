import { javascript } from "@codemirror/lang-javascript";
import { python } from "@codemirror/lang-python";
import { cpp } from "@codemirror/lang-cpp";
import { java } from "@codemirror/lang-java";

export const languages = [
  {
    id: "python",
    label: "Python 3",
    extension: python(),
    judge0Id: 71,
    boilerplate: `# Python 3 program
def main():
    print("Hello, Python!")

if __name__ == "__main__":
    main()`,
  },
  {
    id: "javascript",
    label: "JavaScript (Node.js)",
    extension: javascript({ jsx: true }),
    judge0Id: 63,
    boilerplate: `// JavaScript program
    function main() {
    console.log("Hello, JavaScript!");
}

    main();`,
  },
  {
    id: "cpp",
    label: "C++ (GCC 9.2.0)",
    extension: cpp(),
    judge0Id: 54,
    boilerplate: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello, C++!" << endl;
    return 0;
}`,
  },
  {
    id: "java",
    label: "Java (OpenJDK 13.0.1)",
    extension: java(),
    judge0Id: 62,
    boilerplate: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, Java!");
    }
}`,
  },
];
