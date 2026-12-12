window.GUIDE_DATA = [
  {
    id: "p0-home-how-to-use-this-guide",
    title: "Home: How to Use This Guide",
    group: "Start here",
    blk: null,
    items: [
      {
        t: "p",
        r: [
          [
            "Covers all 20 subjects, grouped into 6 blocks. Each topic lists key concepts, formulas or",
            "",
          ],
          [" code, common exam questions, and practice tasks.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["For every topic, be able to answer four questions: ", ""],
          ["What is it? Why is it used? How does it", "b"],
          [" ", ""],
          ["work? When does it fail?", "b"],
          [" Most theory questions are variations of these four.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Suggested order:", "b"],
          [
            " Blocks 1 and 2 (weeks 1-2), Block 3 (week 3), Block 4 (weeks 4-5), Block",
            "",
          ],
          [" 5 (weeks 6-7), Block 6 and past papers (week 8).", ""],
        ],
      },
    ],
  },
  {
    id: "p1-1-1-fundamentals-of-programming",
    title: "1.1 Fundamentals of Programming",
    group: "Block 1: Programming Core",
    blk: "1",
    items: [
      { t: "h", lv: 4, x: "Key concepts", pg: 1 },
      {
        t: "ul",
        i: [
          [
            ["Variables and data types:", "b"],
            [" int, float, string, boolean; type conversion; mutable vs", ""],
            [" immutable.", ""],
          ],
          [
            ["Operators:", "b"],
            [
              " arithmetic, comparison, logical, bitwise, assignment, membership (",
              "",
            ],
            ["in", "c"],
            ["),", ""],
            [" identity (", ""],
            ["is", "c"],
            [").", ""],
          ],
          [
            ["Control flow:", "b"],
            [" ", ""],
            ["if/elif/else", "c"],
            [", ", ""],
            ["for", "c"],
            [", ", ""],
            ["while", "c"],
            [", ", ""],
            ["break", "c"],
            [", ", ""],
            ["continue", "c"],
            [", ", ""],
            ["pass", "c"],
            [".", ""],
          ],
          [
            ["Functions:", "b"],
            [" parameters, return values, default and keyword arguments, ", ""],
            ["*args", "c"],
            [",", ""],
            [" ", ""],
            ["**kwargs", "c"],
            [", scope (local, global, LEGB rule).", ""],
          ],
          [
            ["Recursion:", "b"],
            [
              " base case plus recursive case; call stack; examples are factorial, Fibonacci,",
              "",
            ],
            [" Tower of Hanoi, binary search.", ""],
          ],
          [
            ["Algorithmic thinking:", "b"],
            [
              " pseudocode, flowcharts, dry runs, time and space complexity.",
              "",
            ],
          ],
          [
            ["OOP basics:", "b"],
            [
              " class, object, constructor, encapsulation, inheritance, polymorphism,",
              "",
            ],
            [" abstraction.", ""],
          ],
        ],
      },
      { t: "h", lv: 4, x: "OOP in one table", pg: 1 },
      {
        t: "table",
        rows: [
          [[["Pillar", ""]], [["Meaning", ""]], [["Example", ""]]],
          [
            [["Encapsulation", ""]],
            [
              ["Bundle data with methods; restrict", ""],
              [" access", ""],
            ],
            [
              ["Private attribute ", ""],
              ["_balance", "c"],
            ],
          ],
          [
            [["Inheritance", ""]],
            [["Child class reuses parent class", ""]],
            [["class Dog(Animal)", "c"]],
          ],
          [
            [["Polymorphism", ""]],
            [
              ["Same method name, different", ""],
              [" behaviour", ""],
            ],
            [
              ["speak()", "c"],
              [" overridden in", ""],
              [" subclasses", ""],
            ],
          ],
          [
            [["Abstraction", ""]],
            [["Hide implementation, expose interface", ""]],
            [["Abstract base class", ""]],
          ],
        ],
      },
      { t: "h", lv: 4, x: "Common exam questions, answered", pg: 2 },
      {
        t: "p",
        r: [
          ["EQ1.", "b"],
          [
            " Difference between recursion and iteration, and when recursion is risky.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["A:", "b"],
          [
            " Recursion solves a problem by calling itself on a smaller input until a base case is",
            "",
          ],
          [
            " reached; iteration repeats a block with a loop. Recursion reads naturally for trees and",
            "",
          ],
          [
            " divide-and-conquer, but every call uses a stack frame (O(n) space), so very deep",
            "",
          ],
          [
            " recursion can overflow the stack, and branching recursion can repeat work (naive",
            "",
          ],
          [
            " Fibonacci is about O(2^n)). Iteration uses constant extra space and is usually faster. Use",
            "",
          ],
          [
            " memoization or convert to a loop when depth or repeated work is a problem.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ2.", "b"],
          [" Dry-run a given code snippet and write its output.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["A:", "b"],
          [
            " Track every variable in a table and update it line by line. Example:",
            "",
          ],
        ],
      },
      {
        t: "code",
        x: "x = 5\nfor i in range(3):\n    x += i\n    if x % 2 == 0:\n        continue\n    print(x)",
      },
      {
        t: "p",
        r: [
          [
            "With i = 0, x stays 5 (odd), so 5 is printed. With i = 1, x becomes 6 (even), so ",
            "",
          ],
          ["continue", "c"],
          [
            " skips the print. With i = 2, x becomes 8 (even), so it is skipped again. Output: ",
            "",
          ],
          ["5", "c"],
          [".", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ3.", "b"],
          [" Call by value vs call by reference (and what Python does).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["A:", "b"],
          [
            " Call by value passes a copy, so changes inside the function do not affect the caller's",
            "",
          ],
          [
            " variable; call by reference passes the variable itself, so they do. Python uses pass by",
            "",
          ],
          [
            " assignment (object reference): the parameter points to the same object. Mutating a",
            "",
          ],
          [
            " mutable object (a list) inside the function is visible outside, while rebinding the name (",
            "",
          ],
          ["x = 10", "c"],
          [") or changing an immutable object (int, str, tuple) is not.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Practice:", "b"],
          [
            " write factorial both recursively and iteratively; reverse a string; check for",
            "",
          ],
          [" palindrome; print a Fibonacci series; build a ", ""],
          ["BankAccount", "c"],
          [" class with deposit and", ""],
          [" withdraw.", ""],
        ],
      },
    ],
  },
  {
    id: "p2-1-2-python-programming",
    title: "1.2 Python Programming",
    group: "Block 1: Programming Core",
    blk: "1",
    items: [
      { t: "h", lv: 4, x: "Core data structures", pg: 3 },
      {
        t: "table",
        rows: [
          [
            [["Type", ""]],
            [["Ordered", ""]],
            [["Mutable", ""]],
            [["Duplicates", ""]],
            [["Syntax", ""]],
          ],
          [
            [["list", ""]],
            [["Yes", ""]],
            [["Yes", ""]],
            [["Yes", ""]],
            [["[1, 2, 3]", "c"]],
          ],
          [
            [["tuple", ""]],
            [["Yes", ""]],
            [["No", ""]],
            [["Yes", ""]],
            [["(1, 2, 3)", "c"]],
          ],
          [
            [["set", ""]],
            [["No", ""]],
            [["Yes", ""]],
            [["No", ""]],
            [["{1, 2, 3}", "c"]],
          ],
          [
            [["dict", ""]],
            [["Yes (3.7+)", ""]],
            [["Yes", ""]],
            [["Unique keys", ""]],
            [["{'a': 1}", "c"]],
          ],
        ],
      },
      { t: "h", lv: 4, x: "Key topics", pg: 3 },
      {
        t: "ul",
        i: [
          [
            ["Comprehensions:", "b"],
            [" ", ""],
            ["[x**2 for x in range(10) if x % 2 == 0]", "c"],
            ["; dict and set", ""],
            [" comprehensions.", ""],
          ],
          [
            ["Strings:", "b"],
            [" slicing, ", ""],
            ["split", "c"],
            [", ", ""],
            ["join", "c"],
            [", ", ""],
            ["strip", "c"],
            [", ", ""],
            ["replace", "c"],
            [", f-strings, regular expressions (", ""],
            ["re", "c"],
            [" module).", ""],
          ],
          [
            ["File handling:", "b"],
            [" ", ""],
            ["open()", "c"],
            [" modes (", ""],
            ["r", "c"],
            [", ", ""],
            ["w", "c"],
            [", ", ""],
            ["a", "c"],
            [", ", ""],
            ["rb", "c"],
            ["), ", ""],
            ["with", "c"],
            [" statement, reading CSV and", ""],
            [" JSON.", ""],
          ],
          [
            ["Exceptions:", "b"],
            [" ", ""],
            ["try/except/else/finally", "c"],
            [", raising exceptions, custom exceptions.", ""],
          ],
          [
            ["Functional tools:", "b"],
            [" ", ""],
            ["lambda", "c"],
            [", ", ""],
            ["map", "c"],
            [", ", ""],
            ["filter", "c"],
            [", ", ""],
            ["reduce", "c"],
            [", ", ""],
            ["zip", "c"],
            [", ", ""],
            ["enumerate", "c"],
            [",", ""],
            [" ", ""],
            ["sorted(key=...)", "c"],
            [".", ""],
          ],
          [
            ["Modules and packages:", "b"],
            [" ", ""],
            ["import", "c"],
            [", ", ""],
            ["from ... import", "c"],
            [", ", ""],
            ["__name__ == '__main__'", "c"],
            [".", ""],
          ],
        ],
      },
      { t: "h", lv: 4, x: "Data science libraries", pg: 3 },
      {
        t: "ul",
        i: [
          [
            ["NumPy:", "b"],
            [" ", ""],
            ["ndarray", "c"],
            [
              ", shape, dtype, broadcasting, vectorization, indexing and slicing,",
              "",
            ],
            [" ", ""],
            ["reshape", "c"],
            [", ", ""],
            ["np.dot", "c"],
            [", ", ""],
            ["np.linalg", "c"],
            [", random module.", ""],
          ],
          [
            ["Pandas:", "b"],
            [" ", ""],
            ["Series", "c"],
            [", ", ""],
            ["DataFrame", "c"],
            [", ", ""],
            ["read_csv", "c"],
            [", ", ""],
            ["head/info/describe", "c"],
            [", ", ""],
            ["loc", "c"],
            [" vs ", ""],
            ["iloc", "c"],
            [",", ""],
            [" boolean filtering, ", ""],
            ["groupby", "c"],
            [", ", ""],
            ["merge/join/concat", "c"],
            [", ", ""],
            ["pivot_table", "c"],
            [", ", ""],
            ["apply", "c"],
            [", handling", ""],
            [" missing values (", ""],
            ["isna", "c"],
            [", ", ""],
            ["fillna", "c"],
            [", ", ""],
            ["dropna", "c"],
            ["), ", ""],
            ["value_counts", "c"],
            [".", ""],
          ],
          [
            ["Matplotlib/Seaborn:", "b"],
            [
              " line, bar, histogram, scatter, box plot, heatmap; subplots, labels,",
              "",
            ],
            [" legends.", ""],
          ],
        ],
      },
      { t: "h", lv: 4, x: "Common exam questions, answered", pg: 4 },
      {
        t: "p",
        r: [
          ["EQ4.", "b"],
          [" ", ""],
          ["loc", "c"],
          [" vs ", ""],
          ["iloc", "c"],
          [".", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" ", ""],
          ["loc", "c"],
          [
            " selects by label (row and column names) and includes the end label in",
            "",
          ],
          [" slices; ", ""],
          ["iloc", "c"],
          [
            " selects by integer position and excludes the end position. Example:",
            "",
          ],
          [" ", ""],
          ["df.loc[0:2, 'age']", "c"],
          [" returns three rows, ", ""],
          ["df.iloc[0:2, 1]", "c"],
          [" returns two.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ5.", "b"],
          [" Shallow copy vs deep copy.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" A shallow copy (", ""],
          ["copy.copy", "c"],
          [", ", ""],
          ["list.copy()", "c"],
          [", ", ""],
          ["a[:]", "c"],
          [") duplicates only the outer", ""],
          [
            " container, so nested objects are shared with the original. A deep copy (",
            "",
          ],
          ["copy.deepcopy", "c"],
          [")", ""],
          [
            " duplicates everything recursively, so the copy is fully independent. Changing",
            "",
          ],
          [" ", ""],
          ["b[0].append(1)", "c"],
          [
            " on a shallow copy of a list of lists also changes the original.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ6.", "b"],
          [" List vs tuple.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" A list is mutable (add, remove, change items), written ", ""],
          ["[1, 2]", "c"],
          ["; a tuple is", ""],
          [" immutable, written ", ""],
          ["(1, 2)", "c"],
          [", slightly faster and less memory, hashable if its items are", ""],
          [
            " hashable, so it can be a dictionary key. Use lists for collections that change and tuples for",
            "",
          ],
          [" fixed records.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ7.", "b"],
          [" ", ""],
          ["is", "c"],
          [" vs ", ""],
          ["==", "c"],
          [".", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" ", ""],
          ["==", "c"],
          [" tests whether two values are equal; ", ""],
          ["is", "c"],
          [" tests whether both names refer to", ""],
          [" the same object in memory. ", ""],
          ["[1,2] == [1,2]", "c"],
          [" is True but ", ""],
          ["[1,2] is [1,2]", "c"],
          [" is False. Use", ""],
          [" ", ""],
          ["is", "c"],
          [" for ", ""],
          ["None", "c"],
          [" checks (", ""],
          ["x is None", "c"],
          [").", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ8.", "b"],
          [" Write a program to count word frequency in a file.", ""],
        ],
      },
      { t: "p", r: [["Answer:", "b"]] },
      {
        t: "code",
        x: "from collections import Counter\nimport re\nwith open('text.txt') as f:\n    words = re.findall(r\"[a-z']+\", f.read().lower())\nfor word, count in Counter(words).most_common(10):\n    print(word, count)",
      },
      {
        t: "p",
        r: [
          [
            "It lowercases the text, extracts words with a regular expression, counts them with",
            "",
          ],
          [" ", ""],
          ["Counter", "c"],
          [", and prints the ten most frequent.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ9.", "b"],
          [" Pandas: group a DataFrame and compute the mean per category.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" ", ""],
          ["df.groupby('category')['sales'].mean()", "c"],
          [" returns the mean of ", ""],
          ["sales", "c"],
          [" per", ""],
          [" category. For several statistics: ", ""],
          [
            "df.groupby('category').agg(avg=('sales', 'mean'), total=('sales', 'sum'), n=('sales', 'count')).reset_index()",
            "c",
          ],
          [".", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Practice:", "b"],
          [" load a CSV, clean nulls, group by a column, plot the result.", ""],
        ],
      },
    ],
  },
  {
    id: "p3-1-3-data-structures-using-python",
    title: "1.3 Data Structures Using Python",
    group: "Block 1: Programming Core",
    blk: "1",
    items: [
      { t: "h", lv: 4, x: "Complexity (Big-O) cheat sheet", pg: 5 },
      {
        t: "table",
        rows: [
          [[["Structure / Operation", ""]], [["Average", ""]], [["Worst", ""]]],
          [[["Array access", ""]], [["O(1)", ""]], [["O(1)", ""]]],
          [[["Array search", ""]], [["O(n)", ""]], [["O(n)", ""]]],
          [
            [["Linked list insert at head", ""]],
            [["O(1)", ""]],
            [["O(1)", ""]],
          ],
          [[["Linked list search", ""]], [["O(n)", ""]], [["O(n)", ""]]],
          [[["Stack push/pop", ""]], [["O(1)", ""]], [["O(1)", ""]]],
          [[["Queue enqueue/dequeue", ""]], [["O(1)", ""]], [["O(1)", ""]]],
          [[["Hash table lookup", ""]], [["O(1)", ""]], [["O(n)", ""]]],
          [[["BST search", ""]], [["O(log n)", ""]], [["O(n)", ""]]],
          [
            [["Balanced BST (AVL) search", ""]],
            [["O(log n)", ""]],
            [["O(log n)", ""]],
          ],
          [
            [["Heap insert/delete", ""]],
            [["O(log n)", ""]],
            [["O(log n)", ""]],
          ],
        ],
      },
      { t: "h", lv: 4, x: "Linear structures", pg: 5 },
      {
        t: "ul",
        i: [
          [
            ["Linked list:", "b"],
            [
              " singly, doubly, circular; node = data + pointer. Operations: insert, delete,",
              "",
            ],
            [" traverse, reverse.", ""],
          ],
          [
            ["Stack (LIFO):", "b"],
            [
              " push, pop, peek. Uses: undo, expression evaluation, balanced",
              "",
            ],
            [" parentheses, DFS, function call stack.", ""],
          ],
          [
            ["Queue (FIFO):", "b"],
            [
              " enqueue, dequeue; circular queue, priority queue, deque. Uses:",
              "",
            ],
            [" scheduling, BFS.", ""],
          ],
        ],
      },
      { t: "h", lv: 4, x: "Non-linear structures", pg: 5 },
      {
        t: "ul",
        i: [
          [
            ["Trees:", "b"],
            [
              " root, leaf, height, depth, degree. Binary tree traversals: ",
              "",
            ],
            ["inorder", "b"],
            [" (L-Root-R),", ""],
            [" ", ""],
            ["preorder", "b"],
            [" (Root-L-R), ", ""],
            ["postorder", "b"],
            [" (L-R-Root), level order.", ""],
          ],
          [
            ["Binary Search Tree:", "b"],
            [" left < root < right; inorder gives sorted output.", ""],
          ],
          [
            ["AVL / balanced trees:", "b"],
            [" balance factor in {-1, 0, 1}; rotations (LL, RR, LR, RL).", ""],
          ],
          [
            ["Heap:", "b"],
            [
              " complete binary tree; min-heap and max-heap; used for priority queues and",
              "",
            ],
            [" heap sort. Python: ", ""],
            ["heapq", "c"],
            [".", ""],
          ],
          [
            ["Graphs:", "b"],
            [
              " vertices and edges; directed/undirected, weighted; representation by",
              "",
            ],
            [
              " adjacency matrix (O(V²) space) or adjacency list (O(V+E) space).",
              "",
            ],
          ],
          [
            ["Graph algorithms:", "b"],
            [
              " BFS (queue), DFS (stack/recursion), Dijkstra (shortest path),",
              "",
            ],
            [
              " Kruskal and Prim (minimum spanning tree), topological sort.",
              "",
            ],
          ],
          [
            ["Hashing:", "b"],
            [
              " hash function, collision handling by chaining and open addressing (linear",
              "",
            ],
            [
              " probing, quadratic probing, double hashing); load factor. Python dict and set use hash",
              "",
            ],
            [" tables.", ""],
          ],
        ],
      },
      { t: "h", lv: 4, x: "Sorting and searching", pg: 6 },
      {
        t: "table",
        rows: [
          [
            [["Algorithm", ""]],
            [["Best", ""]],
            [["Average", ""]],
            [["Worst", ""]],
            [["Stable", ""]],
            [["Notes", ""]],
          ],
          [
            [["Bubble", ""]],
            [["O(n)", ""]],
            [["O(n²)", ""]],
            [["O(n²)", ""]],
            [["Yes", ""]],
            [["Simple, slow", ""]],
          ],
          [
            [["Selection", ""]],
            [["O(n²)", ""]],
            [["O(n²)", ""]],
            [["O(n²)", ""]],
            [["No", ""]],
            [["Few swaps", ""]],
          ],
          [
            [["Insertion", ""]],
            [["O(n)", ""]],
            [["O(n²)", ""]],
            [["O(n²)", ""]],
            [["Yes", ""]],
            [["Good for small or nearly sorted data", ""]],
          ],
          [
            [["Merge", ""]],
            [["O(n log n)", ""]],
            [["O(n log n)", ""]],
            [["O(n log n)", ""]],
            [["Yes", ""]],
            [["Divide and conquer, O(n) extra space", ""]],
          ],
          [
            [["Quick", ""]],
            [["O(n log n)", ""]],
            [["O(n log n)", ""]],
            [["O(n²)", ""]],
            [["No", ""]],
            [["Pivot choice matters", ""]],
          ],
          [
            [["Heap", ""]],
            [["O(n log n)", ""]],
            [["O(n log n)", ""]],
            [["O(n log n)", ""]],
            [["No", ""]],
            [["In place", ""]],
          ],
        ],
      },
      {
        t: "ul",
        i: [
          [
            ["Linear search:", "b"],
            [" O(n). ", ""],
            ["Binary search:", "b"],
            [" O(log n), needs sorted data.", ""],
          ],
        ],
      },
      {
        t: "h",
        lv: 4,
        x: "Python skeleton to memorise (linked list node and stack)",
        pg: 6,
      },
      {
        t: "code",
        x: "class Node:\n    def __init__(self, data):\n        self.data = data\n        self.next = None\nclass Stack:\n    def __init__(self):\n        self.items = []\n    def push(self, x): self.items.append(x)\n    def pop(self): return self.items.pop() if self.items else None\n    def peek(self): return self.items[-1] if self.items else None\n    def is_empty(self): return not self.items",
      },
      { t: "h", lv: 4, x: "Common exam questions, answered", pg: 6 },
      {
        t: "p",
        r: [
          ["EQ10.", "b"],
          [" Compare array and linked list.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " An array stores items in contiguous memory: O(1) access by index, O(n) insertion",
            "",
          ],
          [
            " or deletion in the middle, fixed or resized size. A linked list stores nodes connected by",
            "",
          ],
          [
            " pointers: O(n) access, O(1) insertion or deletion once the position is known, flexible size,",
            "",
          ],
          [" extra memory for pointers, poor cache locality.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ11.", "b"],
          [" Compare stack and queue.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " A stack is LIFO (last in, first out) with push and pop at one end; uses: undo,",
            "",
          ],
          [
            " expression evaluation, recursion, DFS. A queue is FIFO (first in, first out) with enqueue at",
            "",
          ],
          [
            " the rear and dequeue at the front; uses: scheduling, buffering, BFS. All main operations",
            "",
          ],
          [" are O(1).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ12.", "b"],
          [" Compare BFS and DFS.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " BFS visits level by level using a queue, finds the shortest path in an unweighted",
            "",
          ],
          [
            " graph, and uses more memory on wide graphs. DFS goes as deep as possible first using a",
            "",
          ],
          [
            " stack or recursion, uses less memory on wide graphs, and suits cycle detection,",
            "",
          ],
          [
            " topological sort, and connected components. Both take O(V + E) with an adjacency list.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ13.", "b"],
          [
            " Perform inorder, preorder, and postorder traversal on a given tree.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " For a tree with root 1, left child 2 (children 4 and 5), and right child 3: inorder (left,",
            "",
          ],
          [
            " root, right) = 4 2 5 1 3; preorder (root, left, right) = 1 2 4 5 3; postorder (left, right, root) = 4",
            "",
          ],
          [
            " 5 2 3 1; level order = 1 2 3 4 5. Rule: the root's position gives the name.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ14.", "b"],
          [" Insert a sequence into a BST or AVL tree and show rotations.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " BST, insert 8, 3, 10, 1, 6, 14: 8 is the root; 3 and 10 go left and right; 1 and 6 go under",
            "",
          ],
          [
            " 3; 14 goes right of 10. AVL, insert 10, 20, 30, 40, 50: after 30 the node 10 is right-right heavy,",
            "",
          ],
          [
            " so a left rotation makes 20 the root with children 10 and 30; inserting 40 needs no rotation;",
            "",
          ],
          [
            " inserting 50 makes node 30 right-right heavy, so a left rotation at 30 gives 40 with",
            "",
          ],
          [
            " children 30 and 50. Final tree: 20 (left 10, right 40 with children 30 and 50).",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ15.", "b"],
          [" Explain collision handling with an example.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " A collision happens when two keys hash to the same index. With table size 7 and",
            "",
          ],
          [
            " h(k) = k mod 7, the keys 15, 22, and 29 all map to index 1. Chaining keeps a list per slot: slot",
            "",
          ],
          [
            " 1 holds 15 → 22 → 29. Open addressing with linear probing places 15 at slot 1, 22 at slot 2,",
            "",
          ],
          [
            " and 29 at slot 3. Chaining is simpler under heavy load; probing saves pointer memory but",
            "",
          ],
          [" clusters.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Practice:", "b"],
          [
            " implement stack, queue, linked list, BST (insert, search, traversal), BFS and DFS,",
            "",
          ],
          [" binary search, merge sort from scratch.", ""],
        ],
      },
    ],
  },
  {
    id: "p4-1-4-expert-python-programming",
    title: "1.4 Expert Python Programming",
    group: "Block 1: Programming Core",
    blk: "1",
    items: [
      { t: "h", lv: 4, x: "Key topics", pg: 8 },
      {
        t: "ul",
        i: [
          [
            ["Iterators and generators:", "b"],
            [" an iterator implements ", ""],
            ["__iter__", "c"],
            [" and ", ""],
            ["__next__", "c"],
            ["; a", ""],
            [" generator uses ", ""],
            ["yield", "c"],
            [", is lazy, and saves memory. Generator expressions: ", ""],
            ["(x*x for x in range(10**6))", "c"],
            [".", ""],
          ],
          [
            ["Decorators:", "b"],
            [
              " a function that wraps another to add behaviour; used for logging, timing,",
              "",
            ],
            [" caching, authentication.", ""],
          ],
          [
            ["Closures:", "b"],
            [
              " inner function that remembers variables from the enclosing scope.",
              "",
            ],
          ],
          [
            ["Context managers:", "b"],
            [" ", ""],
            ["with", "c"],
            [" statement; ", ""],
            ["__enter__", "c"],
            [" / ", ""],
            ["__exit__", "c"],
            [";", ""],
            [" ", ""],
            ["contextlib.contextmanager", "c"],
            [".", ""],
          ],
          [
            ["Magic (dunder) methods:", "b"],
            [" ", ""],
            ["__init__", "c"],
            [", ", ""],
            ["__str__", "c"],
            [", ", ""],
            ["__repr__", "c"],
            [", ", ""],
            ["__len__", "c"],
            [", ", ""],
            ["__getitem__", "c"],
            [",", ""],
            [" ", ""],
            ["__eq__", "c"],
            [", ", ""],
            ["__add__", "c"],
            [".", ""],
          ],
          [
            ["Advanced OOP:", "b"],
            [" multiple inheritance and MRO, ", ""],
            ["@property", "c"],
            [", ", ""],
            ["@classmethod", "c"],
            [",", ""],
            [" ", ""],
            ["@staticmethod", "c"],
            [", abstract base classes (", ""],
            ["abc", "c"],
            ["), dataclasses.", ""],
          ],
          [
            ["Concurrency:", "b"],
            [" threading vs multiprocessing vs asyncio. The ", ""],
            ["GIL", "b"],
            [" allows one thread to", ""],
            [
              " execute Python bytecode at a time, so threads suit I/O-bound work and",
              "",
            ],
            [" multiprocessing suits CPU-bound work.", ""],
          ],
          [
            ["Memory and performance:", "b"],
            [" reference counting, garbage collection, profiling", ""],
            [" (", ""],
            ["cProfile", "c"],
            [", ", ""],
            ["timeit", "c"],
            ["), ", ""],
            ["functools.lru_cache", "c"],
            [".", ""],
          ],
          [
            ["Quality and packaging:", "b"],
            [" type hints, ", ""],
            ["pytest", "c"],
            [", unit testing, PEP 8, virtual environments,", ""],
            [" ", ""],
            ["pip", "c"],
            [", ", ""],
            ["requirements.txt", "c"],
            [", ", ""],
            ["pyproject.toml", "c"],
            [", logging module.", ""],
          ],
        ],
      },
      { t: "h", lv: 4, x: "Decorator example", pg: 8 },
      {
        t: "code",
        x: 'import time\ndef timer(func):\n    def wrapper(*args, **kwargs):\n        start = time.time()\n        result = func(*args, **kwargs)\n        print(f"{func.__name__} took {time.time()-start:.4f}s")\n        return result\n    return wrapper\n@timer\ndef slow():\n    time.sleep(1)',
      },
      { t: "h", lv: 4, x: "Common exam questions, answered", pg: 9 },
      {
        t: "p",
        r: [
          ["EQ16.", "b"],
          [" Generators vs lists.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " A list stores all items in memory at once and can be indexed and reused; a",
            "",
          ],
          [" generator produces one item at a time with ", ""],
          ["yield", "c"],
          [", uses almost no memory, and can be", ""],
          [" consumed only once. ", ""],
          ["sum(x*x for x in range(10**7))", "c"],
          [" runs without building a ten-", ""],
          [" million-item list.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ17.", "b"],
          [" What is the GIL and what is its impact?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " The Global Interpreter Lock in CPython lets only one thread execute Python",
            "",
          ],
          [
            " bytecode at a time. CPU-bound code gains no speed from threads, but I/O-bound code",
            "",
          ],
          [
            " (network, files) still benefits because threads release the lock while waiting. It exists to",
            "",
          ],
          [" keep memory management simple and safe.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ18.", "b"],
          [" Threading vs multiprocessing.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Threads share memory inside one process (light, good for I/O-bound work,",
            "",
          ],
          [
            " limited by the GIL for CPU work). Processes have separate memory and each has its own",
            "",
          ],
          [
            " interpreter and GIL, so they use several CPU cores for CPU-bound work, at the cost of",
            "",
          ],
          [" more memory and inter-process communication.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ19.", "b"],
          [" Write a decorator.", ""],
        ],
      },
      { t: "p", r: [["Answer:", "b"]] },
      {
        t: "code",
        x: "import time, functools\ndef timer(func):\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        start = time.time()\n        result = func(*args, **kwargs)\n        print(func.__name__, 'took', round(time.time() - start, 4), 's')\n        return result\n    return wrapper\n@timer\ndef work(n):\n    return sum(range(n))",
      },
      {
        t: "p",
        r: [
          ["@timer", "c"],
          [" is shorthand for ", ""],
          ["work = timer(work)", "c"],
          ["; ", ""],
          ["functools.wraps", "c"],
          [" keeps the original", ""],
          [" name and docstring.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ20.", "b"],
          [" Explain closures with an example.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " A closure is an inner function that remembers variables of its enclosing function",
            "",
          ],
          [" even after that function has returned.", ""],
        ],
      },
      {
        t: "code",
        x: "def make_multiplier(n):\n    def multiply(x):\n        return x * n      # n is remembered\n    return multiply\ndouble = make_multiplier(2)\nprint(double(5))   # 10",
      },
      {
        t: "p",
        r: [
          ["EQ21.", "b"],
          [" ", ""],
          ["@staticmethod", "c"],
          [" vs ", ""],
          ["@classmethod", "c"],
          [".", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " A static method receives no automatic first argument and behaves like a plain",
            "",
          ],
          [
            " function placed in the class for organization. A class method receives the class (",
            "",
          ],
          ["cls", "c"],
          [") and", ""],
          [
            " can create instances or read class state, which makes it ideal for alternative constructors",
            "",
          ],
          [" such as ", ""],
          ["Date.from_string('2026-12-09')", "c"],
          [".", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Practice:", "b"],
          [
            " write a caching decorator, a generator that reads a large file line by line, a",
            "",
          ],
          [" custom context manager, and three pytest tests.", ""],
        ],
      },
    ],
  },
  {
    id: "p5-2-1-structured-query-language-sql",
    title: "2.1 Structured Query Language (SQL)",
    group: "Block 2: Data Handling and Databases",
    blk: "2",
    items: [
      { t: "h", lv: 4, x: "Categories of SQL", pg: 10 },
      {
        t: "ul",
        i: [
          [
            ["DDL:", "b"],
            [" ", ""],
            ["CREATE", "c"],
            [", ", ""],
            ["ALTER", "c"],
            [", ", ""],
            ["DROP", "c"],
            [", ", ""],
            ["TRUNCATE", "c"],
          ],
          [
            ["DML:", "b"],
            [" ", ""],
            ["INSERT", "c"],
            [", ", ""],
            ["UPDATE", "c"],
            [", ", ""],
            ["DELETE", "c"],
          ],
          [
            ["DQL:", "b"],
            [" ", ""],
            ["SELECT", "c"],
          ],
          [
            ["DCL:", "b"],
            [" ", ""],
            ["GRANT", "c"],
            [", ", ""],
            ["REVOKE", "c"],
          ],
          [
            ["TCL:", "b"],
            [" ", ""],
            ["COMMIT", "c"],
            [", ", ""],
            ["ROLLBACK", "c"],
            [", ", ""],
            ["SAVEPOINT", "c"],
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Query order of execution (important):", "b"],
          [" ", ""],
          ["FROM", "c"],
          [" → ", ""],
          ["JOIN", "c"],
          [" → ", ""],
          ["WHERE", "c"],
          [" → ", ""],
          ["GROUP BY", "c"],
          [" → ", ""],
          ["HAVING", "c"],
          [" →", ""],
          [" ", ""],
          ["SELECT", "c"],
          [" → ", ""],
          ["DISTINCT", "c"],
          [" → ", ""],
          ["ORDER BY", "c"],
          [" → ", ""],
          ["LIMIT", "c"],
          [".", ""],
        ],
      },
      { t: "h", lv: 4, x: "Core query template", pg: 10 },
      {
        t: "code",
        x: "SELECT department, COUNT(*) AS n, AVG(salary) AS avg_sal\nFROM employees\nWHERE active = 1\nGROUP BY department\nHAVING COUNT(*) > 5\nORDER BY avg_sal DESC\nLIMIT 10;",
      },
      {
        t: "p",
        r: [
          ["WHERE vs HAVING:", "b"],
          [" ", ""],
          ["WHERE", "c"],
          [" filters rows before grouping; ", ""],
          ["HAVING", "c"],
          [" filters groups after", ""],
          [" aggregation.", ""],
        ],
      },
      { t: "h", lv: 4, x: "Joins", pg: 11 },
      {
        t: "table",
        rows: [
          [[["Join", ""]], [["Returns", ""]]],
          [[["INNER", ""]], [["Rows matching in both tables", ""]]],
          [
            [["LEFT", ""]],
            [
              ["All rows from left plus matches from right (NULL if", ""],
              [" none)", ""],
            ],
          ],
          [
            [["RIGHT", ""]],
            [["All rows from right plus matches from left", ""]],
          ],
          [[["FULL OUTER", ""]], [["All rows from both", ""]]],
          [[["CROSS", ""]], [["Cartesian product", ""]]],
          [
            [["SELF", ""]],
            [["Table joined to itself (e.g. employee and manager)", ""]],
          ],
        ],
      },
      { t: "h", lv: 4, x: "Advanced SQL", pg: 11 },
      {
        t: "ul",
        i: [
          [
            ["Subqueries:", "b"],
            [" in ", ""],
            ["WHERE", "c"],
            [", ", ""],
            ["FROM", "c"],
            [", ", ""],
            ["SELECT", "c"],
            ["; correlated subqueries; ", ""],
            ["EXISTS", "c"],
            [", ", ""],
            ["IN", "c"],
            [", ", ""],
            ["ANY", "c"],
            [",", ""],
            [" ", ""],
            ["ALL", "c"],
            [".", ""],
          ],
          [
            ["CTEs:", "b"],
            [" ", ""],
            ["WITH cte AS (...) SELECT ...", "c"],
            ["; recursive CTEs for hierarchies.", ""],
          ],
          [
            ["Window functions:", "b"],
            [" ", ""],
            ["ROW_NUMBER()", "c"],
            [", ", ""],
            ["RANK()", "c"],
            [", ", ""],
            ["DENSE_RANK()", "c"],
            [", ", ""],
            ["LAG()", "c"],
            [", ", ""],
            ["LEAD()", "c"],
            [", ", ""],
            ["SUM() OVER (PARTITION BY ... ORDER BY ...)", "c"],
            [", running totals, moving averages.", ""],
          ],
          [
            ["Set operations:", "b"],
            [" ", ""],
            ["UNION", "c"],
            [", ", ""],
            ["UNION ALL", "c"],
            [", ", ""],
            ["INTERSECT", "c"],
            [", ", ""],
            ["EXCEPT", "c"],
            [".", ""],
          ],
          [
            ["Other:", "b"],
            [" ", ""],
            ["CASE WHEN", "c"],
            [", ", ""],
            ["COALESCE", "c"],
            [", ", ""],
            ["NULL", "c"],
            [" handling (", ""],
            ["IS NULL", "c"],
            [", never ", ""],
            ["= NULL", "c"],
            ["), string and", ""],
            [" date functions, views, stored procedures, triggers.", ""],
          ],
        ],
      },
      { t: "h", lv: 4, x: "Example: top 3 earners per department", pg: 11 },
      {
        t: "code",
        x: "SELECT * FROM (\n  SELECT name, department, salary,\n         DENSE_RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS \nrnk\n  FROM employees\n) t\nWHERE rnk <= 3;",
      },
      { t: "h", lv: 4, x: "Database design", pg: 12 },
      {
        t: "ul",
        i: [
          [
            ["Keys:", "b"],
            [" primary, foreign, candidate, composite, unique.", ""],
          ],
          [
            ["Normalization:", "b"],
            [
              " 1NF (atomic values), 2NF (no partial dependency), 3NF (no transitive",
              "",
            ],
            [
              " dependency), BCNF (every determinant is a candidate key). Denormalize deliberately",
              "",
            ],
            [" for read speed.", ""],
          ],
          [
            ["ACID:", "b"],
            [" Atomicity, Consistency, Isolation, Durability.", ""],
          ],
          [
            ["Transaction isolation levels:", "b"],
            [" read uncommitted, read committed, repeatable read,", ""],
            [
              " serializable; problems are dirty read, non-repeatable read, phantom read.",
              "",
            ],
          ],
          [
            ["Indexes:", "b"],
            [
              " B-tree and hash indexes speed up reads but slow writes; clustered vs non-",
              "",
            ],
            [" clustered.", ""],
          ],
          [
            ["Query tuning:", "b"],
            [" ", ""],
            ["EXPLAIN", "c"],
            [", avoid ", ""],
            ["SELECT *", "c"],
            [", index join and filter columns.", ""],
          ],
        ],
      },
      { t: "h", lv: 4, x: "Common exam questions, answered", pg: 12 },
      {
        t: "p",
        r: [
          ["EQ22.", "b"],
          [" Difference between ", ""],
          ["DELETE", "c"],
          [", ", ""],
          ["TRUNCATE", "c"],
          [", and ", ""],
          ["DROP", "c"],
          [".", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" ", ""],
          ["DELETE", "c"],
          [" removes selected rows (supports ", ""],
          ["WHERE", "c"],
          [", fires triggers, can be rolled", ""],
          [" back). ", ""],
          ["TRUNCATE", "c"],
          [
            " removes all rows quickly, keeps the table structure, resets identity",
            "",
          ],
          [" counters, and usually cannot filter rows. ", ""],
          ["DROP", "c"],
          [" removes the whole table (structure, data,", ""],
          [" indexes).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ23.", "b"],
          [" ", ""],
          ["UNION", "c"],
          [" vs ", ""],
          ["UNION ALL", "c"],
          [".", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" ", ""],
          ["UNION", "c"],
          [
            " combines results and removes duplicate rows (extra sorting work);",
            "",
          ],
          [" ", ""],
          ["UNION ALL", "c"],
          [
            " keeps all rows including duplicates and is faster. Both require the same",
            "",
          ],
          [" number of columns with compatible types.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ24.", "b"],
          [" ", ""],
          ["RANK", "c"],
          [" vs ", ""],
          ["DENSE_RANK", "c"],
          [".", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" For salaries 90, 90, 80: ", ""],
          ["RANK", "c"],
          [" gives 1, 1, 3 (leaves a gap after ties); ", ""],
          ["DENSE_RANK", "c"],
          [" gives 1, 1, 2 (no gaps); ", ""],
          ["ROW_NUMBER", "c"],
          [" gives 1, 2, 3 (always unique).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ25.", "b"],
          [" Normalize a table to 3NF step by step.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" Start with ", ""],
          [
            "Orders(OrderID, ProductID, OrderDate, CustomerID, CustomerName, CustomerCity, ProductName, UnitPrice, Qty)",
            "c",
          ],
          [", key (OrderID,", ""],
          [
            " ProductID). 1NF: all values atomic, no repeating groups (already true). 2NF: remove partial",
            "",
          ],
          [" dependencies, so ", ""],
          ["OrderDate", "c"],
          [", ", ""],
          ["CustomerID", "c"],
          [", ", ""],
          ["CustomerName", "c"],
          [", ", ""],
          ["CustomerCity", "c"],
          [" depend only", ""],
          [" on OrderID, and ", ""],
          ["ProductName", "c"],
          [", ", ""],
          ["UnitPrice", "c"],
          [" depend only on ProductID. Split into", ""],
          [" ", ""],
          [
            "Orders(OrderID, OrderDate, CustomerID, CustomerName, CustomerCity)",
            "c",
          ],
          [",", ""],
          [" ", ""],
          ["Products(ProductID, ProductName, UnitPrice)", "c"],
          [", ", ""],
          ["OrderItems(OrderID, ProductID, Qty)", "c"],
          [". 3NF: remove transitive dependencies, since ", ""],
          ["CustomerName", "c"],
          [" and ", ""],
          ["CustomerCity", "c"],
          [" depend on ", ""],
          ["CustomerID", "c"],
          [", not directly on OrderID. Final: ", ""],
          ["Customers(CustomerID, CustomerName, CustomerCity)", "c"],
          [", ", ""],
          ["Orders(OrderID, OrderDate, CustomerID)", "c"],
          [", ", ""],
          ["Products", "c"],
          [",", ""],
          [" ", ""],
          ["OrderItems", "c"],
          [".", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ26.", "b"],
          [" Query for the second-highest salary.", ""],
        ],
      },
      { t: "p", r: [["Answer:", "b"]] },
      {
        t: "code",
        x: "SELECT MAX(salary) AS second_highest\nFROM employees\nWHERE salary < (SELECT MAX(salary) FROM employees);",
      },
      {
        t: "p",
        r: [
          ["For the nth highest use ", ""],
          ["DENSE_RANK() OVER (ORDER BY salary DESC)", "c"],
          [" and filter the rank.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ27.", "b"],
          [" Query for duplicate rows.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" To list duplicates: ", ""],
          [
            "SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1;",
            "c",
          ],
          [". To delete extras and keep one:", ""],
        ],
      },
      {
        t: "code",
        x: "WITH d AS (\n  SELECT id, ROW_NUMBER() OVER (PARTITION BY email ORDER BY id) AS rn\n  FROM users)\nDELETE FROM users WHERE id IN (SELECT id FROM d WHERE rn > 1);",
      },
      {
        t: "p",
        r: [
          ["EQ28.", "b"],
          [" Query for a running total.", ""],
        ],
      },
      { t: "p", r: [["Answer:", "b"]] },
      {
        t: "code",
        x: "SELECT order_date, amount,\n       SUM(amount) OVER (ORDER BY order_date\n                         ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS \nrunning_total\nFROM orders;",
      },
      {
        t: "p",
        r: [
          ["Practice:", "b"],
          [
            " write 20+ queries on a sample database (employees, orders, customers)",
            "",
          ],
          [
            " covering each join, grouping, subqueries, and window functions.",
            "",
          ],
        ],
      },
    ],
  },
  {
    id: "p6-2-2-unstructured-databases-nosql",
    title: "2.2 Unstructured Databases (NoSQL)",
    group: "Block 2: Data Handling and Databases",
    blk: "2",
    items: [
      {
        t: "p",
        r: [
          ["Why NoSQL:", "b"],
          [
            " flexible schema, horizontal scaling, high write throughput, semi-structured",
            "",
          ],
          [" data.", ""],
        ],
      },
      {
        t: "table",
        rows: [
          [
            [["Type", ""]],
            [["Model", ""]],
            [["Example", ""]],
            [["Best for", ""]],
          ],
          [
            [["Document", ""]],
            [
              ["JSON/BSON", ""],
              [" documents", ""],
            ],
            [
              ["MongoDB,", ""],
              [" CouchDB", ""],
            ],
            [
              ["Content, catalogues, user", ""],
              [" profiles", ""],
            ],
          ],
          [
            [["Key-value", ""]],
            [["Key maps to value", ""]],
            [
              ["Redis,", ""],
              [" DynamoDB", ""],
            ],
            [
              ["Caching, sessions,", ""],
              [" leaderboards", ""],
            ],
          ],
          [
            [
              ["Column-", ""],
              [" family", ""],
            ],
            [
              ["Wide columns grouped", ""],
              [" by family", ""],
            ],
            [
              ["Cassandra,", ""],
              [" HBase", ""],
            ],
            [["Time series, large-scale writes", ""]],
          ],
          [
            [["Graph", ""]],
            [["Nodes and edges", ""]],
            [["Neo4j", ""]],
            [
              ["Social networks,", ""],
              [" recommendations, fraud", ""],
            ],
          ],
        ],
      },
      { t: "h", lv: 4, x: "Key concepts", pg: 14 },
      {
        t: "ul",
        i: [
          [
            ["CAP theorem:", "b"],
            [
              " a distributed system can guarantee only two of Consistency,",
              "",
            ],
            [
              " Availability, Partition tolerance. MongoDB leans CP; Cassandra leans AP.",
              "",
            ],
          ],
          [
            ["BASE vs ACID:", "b"],
            [" Basically Available, Soft state, Eventually consistent.", ""],
          ],
          [
            ["Scaling:", "b"],
            [
              " sharding (horizontal partitioning), replication, replica sets.",
              "",
            ],
          ],
          [
            ["MongoDB basics:", "b"],
            [" database → collection → document; ", ""],
            ["insertOne", "c"],
            [", ", ""],
            ["find", "c"],
            [", ", ""],
            ["updateOne", "c"],
            [",", ""],
            [" ", ""],
            ["deleteOne", "c"],
            [", ", ""],
            ["aggregate", "c"],
            [" pipeline (", ""],
            ["$match", "c"],
            [", ", ""],
            ["$group", "c"],
            [", ", ""],
            ["$sort", "c"],
            [", ", ""],
            ["$project", "c"],
            [", ", ""],
            ["$lookup", "c"],
            ["),", ""],
            [" indexing, embedding vs referencing.", ""],
          ],
          [
            ["Cypher (Neo4j):", "b"],
            [" ", ""],
            ["MATCH (a:Person)-[:FRIEND]->(b) RETURN b", "c"],
            [".", ""],
          ],
        ],
      },
      { t: "h", lv: 4, x: "Example (MongoDB)", pg: 14 },
      {
        t: "code",
        x: 'db.orders.aggregate([\n  { $match: { status: "shipped" } },\n  { $group: { _id: "$customer", total: { $sum: "$amount" } } },\n  { $sort: { total: -1 } }\n])',
      },
      { t: "h", lv: 4, x: "Common exam questions, answered", pg: 14 },
      {
        t: "p",
        r: [
          ["EQ29.", "b"],
          [" SQL vs NoSQL comparison.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " SQL databases use fixed tables and schemas, joins, and ACID transactions, and",
            "",
          ],
          [
            " usually scale vertically; best for structured data and strong consistency (banking, orders).",
            "",
          ],
          [
            " NoSQL databases use flexible models (document, key-value, column, graph), often scale",
            "",
          ],
          [
            " horizontally by sharding, and favour availability and speed with eventual consistency",
            "",
          ],
          [
            " (BASE); best for varied or huge data, caching, and fast-changing schemas.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ30.", "b"],
          [" Explain CAP with examples.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " A distributed system can guarantee only two of Consistency (every read sees",
            "",
          ],
          [
            " the latest write), Availability (every request gets a response), and Partition tolerance (it",
            "",
          ],
          [
            " keeps working when the network splits). Since partitions cannot be avoided, the choice is",
            "",
          ],
          [
            " C or A during a partition. CP example: MongoDB with majority writes or HBase refuses",
            "",
          ],
          [
            " some requests to stay consistent. AP example: Cassandra or DynamoDB answers every",
            "",
          ],
          [
            " request, possibly with slightly stale data, and reconciles later.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ31.", "b"],
          [" When to choose each NoSQL type.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Document (MongoDB): product catalogues, user profiles, content with varying",
            "",
          ],
          [
            " fields. Key-value (Redis): caching, sessions, counters, leaderboards. Column-family",
            "",
          ],
          [
            " (Cassandra, HBase): huge write-heavy time series and logs. Graph (Neo4j): social",
            "",
          ],
          [
            " networks, recommendations, fraud rings, any multi-hop relationships.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ32.", "b"],
          [" Embedding vs referencing in MongoDB.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Embedding stores related data inside one document (for example order lines",
            "",
          ],
          [
            " inside an order): one read gets everything, but data may be duplicated and documents",
            "",
          ],
          [
            " have a size limit. Referencing stores the related document's ID and joins with ",
            "",
          ],
          ["$lookup", "c"],
          [" or", ""],
          [
            " a second query: less duplication and good for many-to-many data, but more queries.",
            "",
          ],
          [
            " Embed when data is read together and is bounded; reference when it is large, shared, or",
            "",
          ],
          [" changes independently.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Practice:", "b"],
          [
            " create a collection, insert 10 documents, query with filters, run an aggregation.",
            "",
          ],
        ],
      },
    ],
  },
  {
    id: "p7-2-3-data-science-toolkits",
    title: "2.3 Data Science Toolkits",
    group: "Block 2: Data Handling and Databases",
    blk: "2",
    items: [
      {
        t: "ul",
        i: [
          [
            ["Environment:", "b"],
            [" Jupyter Notebook/Lab, Google Colab, VS Code, Anaconda,", ""],
            [" ", ""],
            ["venv", "c"],
            [" /", ""],
            ["conda", "c"],
            [", ", ""],
            ["pip", "c"],
            [".", ""],
          ],
          [
            ["Version control (Git):", "b"],
            [" ", ""],
            ["init", "c"],
            [", ", ""],
            ["clone", "c"],
            [", ", ""],
            ["add", "c"],
            [", ", ""],
            ["commit", "c"],
            [", ", ""],
            ["push", "c"],
            [", ", ""],
            ["pull", "c"],
            [", ", ""],
            ["branch", "c"],
            [", ", ""],
            ["merge", "c"],
            [",", ""],
            [" ", ""],
            ["rebase", "c"],
            [", pull requests, ", ""],
            [".gitignore", "c"],
            [", resolving merge conflicts.", ""],
          ],
          [
            ["Core libraries:", "b"],
            [
              " NumPy (arrays), Pandas (tables), SciPy (scientific computing),",
              "",
            ],
            [
              " Matplotlib/Seaborn/Plotly (visualization), Scikit-learn (classical ML), Statsmodels",
              "",
            ],
            [
              " (statistics and time series), TensorFlow/Keras/PyTorch (deep learning),",
              "",
            ],
            [" NLTK/spaCy/Hugging Face (NLP), OpenCV (vision).", ""],
          ],
          [
            ["Big data basics:", "b"],
            [" Hadoop (HDFS, MapReduce, YARN), Spark (RDD, DataFrame, in-", ""],
            [
              " memory processing, PySpark), why Spark is faster than MapReduce.",
              "",
            ],
          ],
          [
            ["Data science workflow (CRISP-DM):", "b"],
            [" business understanding → data understanding", ""],
            [" → data preparation → modelling → evaluation → deployment.", ""],
          ],
          [
            ["Reproducibility:", "b"],
            [
              " fixed random seeds, requirements files, notebooks plus scripts,",
              "",
            ],
            [" documentation.", ""],
          ],
        ],
      },
      { t: "h", lv: 4, x: "Common exam questions, answered", pg: 16 },
      {
        t: "p",
        r: [
          ["EQ33.", "b"],
          [" Purpose of each library.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " NumPy: fast n-dimensional arrays and maths. Pandas: tables (DataFrames) for",
            "",
          ],
          [
            " cleaning and analysis. SciPy: scientific and statistical routines. Matplotlib/Seaborn/Plotly:",
            "",
          ],
          [
            " visualization. Scikit-learn: classical machine learning, preprocessing, and evaluation.",
            "",
          ],
          [
            " Statsmodels: statistical models and time series. TensorFlow/Keras/PyTorch: deep learning.",
            "",
          ],
          [
            " NLTK/spaCy/Hugging Face: language processing. OpenCV: image processing.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ34.", "b"],
          [" Hadoop vs Spark.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Hadoop stores data in HDFS and processes it with MapReduce, writing",
            "",
          ],
          [
            " intermediate results to disk, which suits very large batch jobs but is slow. Spark keeps",
            "",
          ],
          [
            " data in memory with a DAG scheduler, runs much faster (often 10 to 100 times for iterative",
            "",
          ],
          [
            " work), and also supports SQL, streaming, and machine learning. Spark often runs on",
            "",
          ],
          [" Hadoop's storage and cluster manager (YARN).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ35.", "b"],
          [" Steps of the data science lifecycle.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Business understanding → data collection → data understanding and EDA → data",
            "",
          ],
          [
            " preparation (cleaning, feature engineering) → modelling → evaluation → deployment →",
            "",
          ],
          [" monitoring and iteration (CRISP-DM style).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ36.", "b"],
          [" Why use Git?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " It records every change with history, so you can compare, undo, and find who",
            "",
          ],
          [
            " changed what. Branches allow parallel work without breaking the main code, merges and",
            "",
          ],
          [
            " pull requests support teamwork and review, and remote hosting (GitHub) provides",
            "",
          ],
          [
            " backup and sharing, which also makes experiments reproducible.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Practice:", "b"],
          [
            " create a virtual environment, install packages, push a small project to GitHub.",
            "",
          ],
        ],
      },
    ],
  },
  {
    id: "p8-3-1-statistical-analytics",
    title: "3.1 Statistical Analytics",
    group: "Block 3: Statistics and Analytics",
    blk: "3",
    items: [
      { t: "h", lv: 4, x: "Descriptive statistics", pg: 17 },
      {
        t: "ul",
        i: [
          [
            ["Central tendency:", "b"],
            [" mean, median, mode (use median when data is skewed or has", ""],
            [" outliers).", ""],
          ],
          [
            ["Spread:", "b"],
            [
              " range, variance, standard deviation, IQR, coefficient of variation.",
              "",
            ],
          ],
          [
            ["Shape:", "b"],
            [" skewness (asymmetry), kurtosis (tail weight).", ""],
          ],
          [
            ["Visuals:", "b"],
            [" histogram, box plot, Q-Q plot, scatter plot.", ""],
          ],
        ],
      },
      { t: "h", lv: 4, x: "Key formulas", pg: 17 },
      {
        t: "table",
        rows: [
          [[["Quantity", ""]], [["Formula", ""]]],
          [[["Mean", ""]], [["x̄ = Σx / n", ""]]],
          [[["Sample variance", ""]], [["s² = Σ(x - x̄)² / (n - 1)", ""]]],
          [[["Standard error", ""]], [["SE = s / √n", ""]]],
          [[["z-score", ""]], [["z = (x - μ) / σ", ""]]],
          [
            [["Covariance", ""]],
            [["cov(X,Y) = Σ(x - x̄)(y - ȳ) / (n - 1)", ""]],
          ],
          [
            [["Pearson correlation", ""]],
            [["r = cov(X,Y) / (sₓ sᵧ), range -1 to +1", ""]],
          ],
          [[["Bayes' theorem", ""]], [["P(A|B) = P(B|A) P(A) / P(B)", ""]]],
        ],
      },
      { t: "h", lv: 4, x: "Probability", pg: 17 },
      {
        t: "ul",
        i: [
          [
            [
              "Rules: addition, multiplication, conditional probability, independence, total probability.",
              "",
            ],
          ],
          [
            ["Discrete distributions:", "b"],
            [" Bernoulli, Binomial, Poisson, Geometric.", ""],
          ],
          [
            ["Continuous distributions:", "b"],
            [" Uniform, Normal (68-95-99.7 rule), Exponential, t, chi-", ""],
            [" square, F.", ""],
          ],
          [
            ["Expectation and variance", "b"],
            [" of random variables.", ""],
          ],
          [
            ["Law of Large Numbers", "b"],
            [" and ", ""],
            ["Central Limit Theorem (CLT):", "b"],
            [" the distribution of sample", ""],
            [
              " means approaches normal as n grows, regardless of the population shape.",
              "",
            ],
          ],
        ],
      },
      { t: "h", lv: 4, x: "Inference", pg: 17 },
      {
        t: "ul",
        i: [
          [
            ["Sampling methods:", "b"],
            [
              " simple random, stratified, cluster, systematic; sampling bias.",
              "",
            ],
          ],
          [
            ["Point and interval estimation:", "b"],
            [" confidence interval = estimate ± critical value × SE. A", ""],
            [
              " 95% CI means that 95% of such intervals built from repeated samples would contain",
              "",
            ],
            [" the true parameter.", ""],
          ],
          [
            ["Hypothesis testing steps:", "b"],
            [" state H₀ and H₁ → choose significance level α → pick test", ""],
            [" and compute statistic → find p-value → decide.", ""],
          ],
          [
            ["p-value:", "b"],
            [
              " probability of results at least as extreme as observed, assuming H₀ is true. It",
              "",
            ],
            [" is not the probability that H₀ is true.", ""],
          ],
          [
            ["Errors:", "b"],
            [
              " Type I (false positive, probability α), Type II (false negative, probability β);",
              "",
            ],
            [" power = 1 - β.", ""],
          ],
        ],
      },
      { t: "h", lv: 4, x: "Choosing a test", pg: 18 },
      {
        t: "table",
        rows: [
          [[["Situation", ""]], [["Test", ""]]],
          [
            [["One sample mean vs known value", ""]],
            [["One-sample t-test (or z-test, large n)", ""]],
          ],
          [[["Two independent group means", ""]], [["Independent t-test", ""]]],
          [[["Same subjects before/after", ""]], [["Paired t-test", ""]]],
          [[["Three or more group means", ""]], [["ANOVA (F-test)", ""]]],
          [
            [["Two categorical variables", ""]],
            [["Chi-square test of independence", ""]],
          ],
          [
            [["Goodness of fit to a distribution", ""]],
            [["Chi-square goodness of fit", ""]],
          ],
          [
            [["Non-normal data", ""]],
            [["Mann-Whitney U, Wilcoxon, Kruskal-Wallis", ""]],
          ],
          [[["Normality check", ""]], [["Shapiro-Wilk", ""]]],
        ],
      },
      { t: "h", lv: 4, x: "Regression and correlation", pg: 18 },
      {
        t: "ul",
        i: [
          [
            ["Simple linear regression:", "b"],
            [" y = β₀ + β₁x + ε, fitted by least squares. ", ""],
            ["Multiple regression", "b"],
            [" uses several predictors.", ""],
          ],
          [
            ["Assumptions (LINE):", "b"],
            [
              " Linearity, Independence of errors, Normality of residuals, Equal",
              "",
            ],
            [" variance (homoscedasticity).", ""],
          ],
          [
            ["Metrics:", "b"],
            [
              " R², adjusted R², residual analysis, multicollinearity (VIF).",
              "",
            ],
          ],
          [["Correlation does not imply causation.", ""]],
        ],
      },
      { t: "h", lv: 4, x: "Python for statistics", pg: 18 },
      {
        t: "code",
        x: "from scipy import stats\nt, p = stats.ttest_ind(group_a, group_b)\nchi2, p, dof, exp = stats.chi2_contingency(table)\nF, p = stats.f_oneway(g1, g2, g3)",
      },
      { t: "h", lv: 4, x: "Common exam questions, answered", pg: 19 },
      {
        t: "p",
        r: [
          ["EQ37.", "b"],
          [" Bayes' theorem, medical test.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Disease prevalence 2%, sensitivity 90%, false-positive rate 10%. P(disease |",
            "",
          ],
          [
            " positive) = (0.90 × 0.02) / (0.90 × 0.02 + 0.10 × 0.98) = 0.018 / 0.116 ≈ 0.155, so only about",
            "",
          ],
          [
            " 15.5% of positives truly have the disease, because the disease is rare (base-rate effect).",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ38.", "b"],
          [" Bayes' theorem, spam filter.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            ' 40% of mail is spam; the word "offer" appears in 50% of spam and 5% of normal',
            "",
          ],
          [
            " mail. P(spam | offer) = (0.50 × 0.40) / (0.50 × 0.40 + 0.05 × 0.60) = 0.20 / 0.23 ≈ 0.87, so an",
            "",
          ],
          [' email containing "offer" is about 87% likely to be spam.', ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ39.", "b"],
          [" Perform a t-test by hand.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Sample 54, 56, 52, 58, 55 (n = 5); H₀: μ = 50, H₁: μ ≠ 50, α = 0.05. Mean = 55.",
            "",
          ],
          [
            " Deviations: -1, 1, -3, 3, 0, so squares sum to 20 and s² = 20/4 = 5, s ≈ 2.236. Standard error =",
            "",
          ],
          [
            " 2.236/√5 = 1.0. t = (55 - 50)/1.0 = 5.0 with df = 4. The two-tailed critical value is 2.776, and",
            "",
          ],
          [
            " 5.0 exceeds it, so reject H₀: the mean differs significantly from 50.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ40.", "b"],
          [" Perform a chi-square test by hand.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Observed table (smoker vs disease): smokers 30 yes, 20 no; non-smokers 20 yes,",
            "",
          ],
          [
            " 30 no (n = 100). Under independence every expected count = (50 × 50)/100 = 25. χ² = Σ(O -",
            "",
          ],
          [
            " E)²/E = 4 × (5²/25) = 4. With df = (2-1)(2-1) = 1, the critical value at 0.05 is 3.84; since 4 >",
            "",
          ],
          [
            " 3.84, reject independence: smoking and disease are associated (p ≈ 0.046).",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ41.", "b"],
          [" Explain the CLT.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " For a sufficiently large sample size n (often 30 or more), the distribution of the",
            "",
          ],
          [
            " sample mean is approximately normal with mean μ and standard error σ/√n, whatever the",
            "",
          ],
          [
            " population's shape (given finite variance). It justifies confidence intervals and t/z tests on",
            "",
          ],
          [" means.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ42.", "b"],
          [" Explain the p-value.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " The probability, assuming H₀ is true, of obtaining a result at least as extreme as",
            "",
          ],
          [
            " the one observed. A small p-value (below α) is evidence against H₀. It is not the probability",
            "",
          ],
          [" that H₀ is true, nor the size or importance of the effect.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ43.", "b"],
          [" Type I and Type II errors.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Type I: rejecting a true H₀ (false positive), probability α. Type II: failing to reject a",
            "",
          ],
          [
            " false H₀ (false negative), probability β. Power = 1 - β. Lowering α raises β unless the sample",
            "",
          ],
          [
            " size grows. Example: convicting an innocent person is Type I; freeing a guilty one is Type II.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ44.", "b"],
          [" Confidence intervals.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Interval = estimate ± critical value × standard error. Example: mean 55, s = 10, n =",
            "",
          ],
          [
            " 25 gives SE = 2; with t(24) = 2.064, margin = 4.13, so the 95% CI is about (50.9, 59.1).",
            "",
          ],
          [
            " Interpretation: 95% of intervals built this way over repeated sampling contain the true",
            "",
          ],
          [
            " mean. A wider interval means more uncertainty (smaller n or higher confidence).",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ45.", "b"],
          [" Interpret a regression output table.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" Suppose ", ""],
          ["score = 12.0 + 3.5·hours - 1.2·absences", "c"],
          [", with p < 0.001 for hours,", ""],
          [
            " p = 0.03 for absences, R² = 0.72, adjusted R² = 0.70, and F-test p < 0.001. Each extra study",
            "",
          ],
          [
            " hour adds 3.5 points on average holding absences fixed; each absence lowers the score",
            "",
          ],
          [
            " by 1.2. Both coefficients are significant at 5%. The model explains 72% of the variance in",
            "",
          ],
          [
            " scores, and the significant F-test shows the predictors jointly matter. Then check residual",
            "",
          ],
          [
            " plots, multicollinearity (VIF), and assumptions before trusting it.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Practice:", "b"],
          [
            " run each test in Python on a sample dataset and write a one-line conclusion for",
            "",
          ],
          [" each.", ""],
        ],
      },
    ],
  },
  {
    id: "p9-3-2-insight-analytics",
    title: "3.2 Insight Analytics",
    group: "Block 3: Statistics and Analytics",
    blk: "3",
    items: [
      { t: "h", lv: 4, x: "Exploratory Data Analysis (EDA) checklist", pg: 20 },
      {
        t: "p",
        r: [
          ["1. Shape, dtypes, memory (", ""],
          ["df.info()", "c"],
          [", ", ""],
          ["df.describe()", "c"],
          [").", ""],
        ],
      },
      {
        t: "p",
        r: [
          [
            "2. Missing values: count, pattern, strategy (drop, impute with mean/median/mode,",
            "",
          ],
        ],
      },
      { t: "p", r: [["model-based, flag column).", ""]] },
      { t: "p", r: [["3. Duplicates and inconsistent categories.", ""]] },
      {
        t: "p",
        r: [
          [
            "4. Outliers: IQR rule (below Q1 - 1.5×IQR or above Q3 + 1.5×IQR), z-score, isolation forest.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [["5. Univariate analysis: distributions and counts.", ""]],
      },
      {
        t: "p",
        r: [
          [
            "6. Bivariate analysis: correlation matrix, scatter plots, grouped box plots, cross-tabs.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [["7. Feature engineering ideas and target relationship.", ""]],
      },
      { t: "h", lv: 4, x: "Business analytics topics", pg: 20 },
      {
        t: "ul",
        i: [
          [
            ["Types of analytics:", "b"],
            [
              " descriptive (what happened), diagnostic (why), predictive (what",
              "",
            ],
            [" will happen), prescriptive (what should we do).", ""],
          ],
          [
            ["KPIs and metrics:", "b"],
            [
              " conversion rate, churn, customer lifetime value (CLV), average",
              "",
            ],
            [" order value, retention, ROI.", ""],
          ],
          [
            ["A/B testing:", "b"],
            [
              " control vs treatment, hypothesis, sample size, randomisation,",
              "",
            ],
            [
              " significance and practical significance, pitfalls (peeking, multiple testing, novelty",
              "",
            ],
            [" effect).", ""],
          ],
          [
            ["Cohort analysis:", "b"],
            [
              " group users by signup period and track behaviour over time.",
              "",
            ],
          ],
          [
            ["Funnel analysis:", "b"],
            [" step-by-step conversion and drop-off.", ""],
          ],
          [
            ["Segmentation:", "b"],
            [" RFM (Recency, Frequency, Monetary), clustering.", ""],
          ],
          [
            ["Association rules:", "b"],
            [" support, confidence, lift (market basket analysis).", ""],
          ],
          [
            ["Data storytelling:", "b"],
            [
              " start with the question, show the key insight, support with one",
              "",
            ],
            [" clear chart, end with a recommendation.", ""],
          ],
          [
            ["Visualization principles:", "b"],
            [
              " choose the right chart, avoid clutter, avoid misleading axes,",
              "",
            ],
            [" use colour with purpose.", ""],
          ],
        ],
      },
      { t: "h", lv: 4, x: "Common exam questions, answered", pg: 21 },
      {
        t: "p",
        r: [
          ["EQ46.", "b"],
          [" Types of analytics with examples.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Descriptive (what happened): monthly sales dashboard. Diagnostic (why): drill-",
            "",
          ],
          [
            " down showing sales fell because one region's stock ran out. Predictive (what will happen):",
            "",
          ],
          [
            " forecast next quarter's demand or customer churn. Prescriptive (what to do): recommend",
            "",
          ],
          [" the discount or inventory plan that maximizes profit.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ47.", "b"],
          [" Design an A/B test.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " (1) Define the goal and one primary metric, such as conversion rate. (2) State H₀",
            "",
          ],
          [
            " (no difference) and H₁. (3) Compute sample size: to detect 10% → 12% conversion at α =",
            "",
          ],
          [
            " 0.05 and power 0.8 you need about 3,800 users per group. (4) Randomly assign users to",
            "",
          ],
          [
            " control (A) and variant (B). (5) Run for a fixed period covering full weekly cycles and do",
            "",
          ],
          [
            " not stop early because of peeking. (6) Test the difference (two-proportion z-test) and",
            "",
          ],
          [
            " check practical impact and guardrail metrics. (7) Decide and document.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ48.", "b"],
          [" Explain lift, support, and confidence.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Of 100 baskets, bread appears in 40, butter in 30, and both in 20. For the rule",
            "",
          ],
          [
            " bread → butter: support = 20/100 = 0.20; confidence = 20/40 = 0.50; lift = 0.50 / 0.30 ≈ 1.67.",
            "",
          ],
          [
            " Lift above 1 means buying bread makes butter more likely than chance; 1 means",
            "",
          ],
          [" independent; below 1 means negative association.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ49.", "b"],
          [" Describe an EDA workflow.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Check shape, types, and summary statistics; inspect missing values, duplicates,",
            "",
          ],
          [
            " and inconsistent categories; detect outliers (IQR rule, z-score); study each variable",
            "",
          ],
          [
            " (histograms, counts); study relationships (correlation matrix, scatter plots, grouped box",
            "",
          ],
          [
            " plots, cross-tabs); relate features to the target; note feature-engineering ideas; and",
            "",
          ],
          [
            " summarize findings and data-quality issues in a short report.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Practice:", "b"],
          [" do full EDA on one dataset and write five business insights.", ""],
        ],
      },
    ],
  },
  {
    id: "p10-3-3-business-intelligence",
    title: "3.3 Business Intelligence",
    group: "Block 3: Statistics and Analytics",
    blk: "3",
    items: [
      { t: "h", lv: 4, x: "Core concepts", pg: 22 },
      {
        t: "ul",
        i: [
          [
            ["BI architecture:", "b"],
            [
              " data sources → ETL/ELT → data warehouse / data marts → OLAP →",
              "",
            ],
            [" reporting and dashboards.", ""],
          ],
          [
            ["ETL vs ELT:", "b"],
            [
              " Extract-Transform-Load transforms before loading; ELT loads raw data",
              "",
            ],
            [
              " first and transforms inside the warehouse (common in cloud).",
              "",
            ],
          ],
          [
            ["Data warehouse:", "b"],
            [" subject-oriented, integrated, time-variant, non-volatile. ", ""],
            ["Data mart", "b"],
            [" is", ""],
            [" a department-level subset. ", ""],
            ["Data lake", "b"],
            [" stores raw data of any format. ", ""],
            ["Lakehouse", "b"],
            [" combines both.", ""],
          ],
        ],
      },
      {
        t: "table",
        rows: [
          [[["OLTP", ""]], [["OLAP", ""]]],
          [
            [["Day-to-day transactions", ""]],
            [["Analysis and decision support", ""]],
          ],
          [
            [["Many short reads/writes", ""]],
            [["Complex read-heavy queries", ""]],
          ],
          [[["Normalized", ""]], [["Denormalized", ""]]],
          [[["Current data", ""]], [["Historical data", ""]]],
          [
            [["Example: banking app", ""]],
            [["Example: sales trend report", ""]],
          ],
        ],
      },
      { t: "h", lv: 4, x: "Dimensional modelling", pg: 22 },
      {
        t: "ul",
        i: [
          [
            ["Fact table:", "b"],
            [
              " measurable events (sales amount, quantity) plus foreign keys.",
              "",
            ],
          ],
          [
            ["Dimension tables:", "b"],
            [" descriptive context (date, product, customer, store).", ""],
          ],
          [
            ["Star schema:", "b"],
            [
              " one fact table surrounded by denormalized dimensions (fast, simple).",
              "",
            ],
          ],
          [
            ["Snowflake schema:", "b"],
            [
              " dimensions normalized into sub-dimensions (less redundancy,",
              "",
            ],
            [" more joins).", ""],
          ],
          [
            ["Slowly Changing Dimensions:", "b"],
            [" Type 1 overwrite, Type 2 add new row with history, Type", ""],
            [" 3 add column.", ""],
          ],
          [
            ["Granularity:", "b"],
            [" the level of detail of one fact row.", ""],
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["OLAP operations:", "b"],
          [
            " roll-up, drill-down, slice, dice, pivot. Types: MOLAP, ROLAP, HOLAP.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Tools and practice:", "b"],
          [
            " Power BI (Power Query, DAX measures, relationships, slicers), Tableau",
            "",
          ],
          [
            " (dimensions vs measures, calculated fields), data governance, data quality, KPI",
            "",
          ],
          [" dashboards, self-service BI.", ""],
        ],
      },
      { t: "h", lv: 4, x: "Common exam questions, answered", pg: 23 },
      {
        t: "p",
        r: [
          ["EQ50.", "b"],
          [" Draw a star schema for a retail case.", ""],
        ],
      },
      { t: "p", r: [["Answer:", "b"]] },
      {
        t: "code",
        x: " dim_date      dim_product\n    \\             /\n     \\           /\n      fact_sales  ---- dim_customer\n     /           \\\n    /             \\\n dim_store         (measures: quantity, revenue, discount)",
      },
      {
        t: "p",
        r: [
          [
            "fact_sales(date_key, product_key, customer_key, store_key, quantity, revenue)",
            "c",
          ],
          [
            " holds one row per sale line. Each dimension holds descriptive attributes:",
            "",
          ],
          [" ", ""],
          ["dim_date", "c"],
          [" (day, month, quarter, year), ", ""],
          ["dim_product", "c"],
          [" (name, category, brand),", ""],
          [" ", ""],
          ["dim_customer", "c"],
          [" (name, city, segment), ", ""],
          ["dim_store", "c"],
          [" (name, region). The fact table keys are", ""],
          [" foreign keys to the dimensions' primary (surrogate) keys.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ51.", "b"],
          [" OLTP vs OLAP.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " OLTP handles many short read/write transactions on current, normalized data",
            "",
          ],
          [
            " (banking app, order entry) with fast response and high concurrency. OLAP handles",
            "",
          ],
          [
            " complex, read-heavy analytical queries on large historical, denormalized data (sales",
            "",
          ],
          [" trends) for decision support, usually in a warehouse.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ52.", "b"],
          [" ETL steps.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Extract data from sources (databases, files, APIs); Transform it (clean,",
            "",
          ],
          [
            " deduplicate, standardize formats, join, aggregate, apply business rules, handle missing",
            "",
          ],
          [
            " values); Load it into the warehouse (full or incremental load). Then validate, schedule, and",
            "",
          ],
          [
            " monitor the jobs. In ELT the raw data is loaded first and transformed inside the warehouse.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ53.", "b"],
          [" Star vs snowflake schema.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " A star schema has one fact table with denormalized dimension tables: fewer",
            "",
          ],
          [
            " joins, faster queries, simpler, but more redundancy. A snowflake schema normalizes",
            "",
          ],
          [
            " dimensions into sub-tables (product → category → department): less redundancy and",
            "",
          ],
          [" storage but more joins and complexity.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ54.", "b"],
          [" Slowly changing dimensions.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " They handle dimension attributes that change over time (a customer moves",
            "",
          ],
          [
            " city). Type 1 overwrites the old value (no history). Type 2 adds a new row with start date,",
            "",
          ],
          [
            " end date, and current flag (full history, most common). Type 3 adds a column for the",
            "",
          ],
          [" previous value (limited history).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Practice:", "b"],
          [
            " sketch a star schema for sales (fact_sales with date, product, customer, store",
            "",
          ],
          [" dimensions) and build a one-page dashboard.", ""],
        ],
      },
    ],
  },
  {
    id: "p11-4-1-machine-learning-models",
    title: "4.1 Machine Learning Models",
    group: "Block 4: Machine Learning",
    blk: "4",
    items: [
      {
        t: "p",
        r: [
          ["Types of learning:", "b"],
          [
            " supervised (labelled), unsupervised (unlabelled), semi-supervised,",
            "",
          ],
          [" self-supervised, reinforcement (agent, reward, policy).", ""],
        ],
      },
      { t: "h", lv: 4, x: "Model summary", pg: 24 },
      {
        t: "table",
        rows: [
          [
            [["Model", ""]],
            [["Task", ""]],
            [["Idea", ""]],
            [["Strengths", ""]],
            [["Weaknesses", ""]],
          ],
          [
            [
              ["Linear", ""],
              [" regression", ""],
            ],
            [["Regression", ""]],
            [
              ["Fit line minimizing", ""],
              [" squared error", ""],
            ],
            [
              ["Interpretable,", ""],
              [" fast", ""],
            ],
            [
              ["Assumes", ""],
              [" linearity,", ""],
              [" sensitive to", ""],
              [" outliers", ""],
            ],
          ],
          [
            [
              ["Logistic", ""],
              [" regression", ""],
            ],
            [["Classification", ""]],
            [
              ["Sigmoid on linear", ""],
              [" score gives", ""],
              [" probability", ""],
            ],
            [
              ["Interpretable,", ""],
              [" baseline", ""],
            ],
            [["Linear boundary", ""]],
          ],
          [
            [["KNN", ""]],
            [["Both", ""]],
            [
              ["Vote of k nearest", ""],
              [" points", ""],
            ],
            [
              ["No training,", ""],
              [" simple", ""],
            ],
            [
              ["Slow at", ""],
              [" prediction, needs", ""],
              [" scaling", ""],
            ],
          ],
          [
            [["Naive Bayes", ""]],
            [["Classification", ""]],
            [
              ["Bayes' theorem", ""],
              [" with", ""],
              [" independence", ""],
              [" assumption", ""],
            ],
            [
              ["Fast, good for", ""],
              [" text", ""],
            ],
            [
              ["Independence", ""],
              [" assumption", ""],
            ],
          ],
          [
            [
              ["Decision", ""],
              [" tree", ""],
            ],
            [["Both", ""]],
            [
              ["Split on features", ""],
              [" by Gini or entropy", ""],
            ],
            [
              ["Interpretable,", ""],
              [" no scaling", ""],
            ],
            [["Overfits easily", ""]],
          ],
          [
            [["SVM", ""]],
            [["Both", ""]],
            [
              ["Maximum-margin", ""],
              [" hyperplane,", ""],
              [" kernels", ""],
            ],
            [
              ["Good in high", ""],
              [" dimensions", ""],
            ],
            [
              ["Slow on big data,", ""],
              [" kernel tuning", ""],
            ],
          ],
          [
            [["K-means", ""]],
            [["Clustering", ""]],
            [
              ["Assign to nearest", ""],
              [" centroid, update", ""],
              [" centroids", ""],
            ],
            [["Simple, fast", ""]],
            [
              ["Needs k,", ""],
              [" spherical clusters", ""],
            ],
          ],
          [
            [["Hierarchical", ""]],
            [["Clustering", ""]],
            [
              ["Dendrogram,", ""],
              [" agglomerative", ""],
            ],
            [
              ["No k needed", ""],
              [" upfront", ""],
            ],
            [
              ["Costly for large", ""],
              [" data", ""],
            ],
          ],
          [
            [["DBSCAN", ""]],
            [["Clustering", ""]],
            [["Density-based", ""]],
            [
              ["Finds arbitrary", ""],
              [" shapes and", ""],
              [" noise", ""],
            ],
            [
              ["Parameter", ""],
              [" sensitive", ""],
            ],
          ],
          [
            [["PCA", ""]],
            [
              ["Dimensionality", ""],
              [" reduction", ""],
            ],
            [
              ["Project onto", ""],
              [" directions of", ""],
              [" maximum", ""],
              [" variance", ""],
            ],
            [
              ["Reduces noise", ""],
              [" and dimensions", ""],
            ],
            [
              ["Loses", ""],
              [" interpretability", ""],
            ],
          ],
        ],
      },
      { t: "h", lv: 4, x: "Key formulas", pg: 25 },
      {
        t: "ul",
        i: [
          [["Sigmoid: σ(z) = 1 / (1 + e⁻ᶻ)", ""]],
          [
            [
              "Entropy: H = -Σ p log₂ p; Gini: G = 1 - Σ p²; Information gain = parent entropy - weighted",
              "",
            ],
            [" child entropy.", ""],
          ],
          [["Euclidean distance: d = √Σ(xᵢ - yᵢ)²", ""]],
          [["Gradient descent update: θ := θ - α ∂J/∂θ", ""]],
        ],
      },
      { t: "h", lv: 4, x: "Core ideas", pg: 25 },
      {
        t: "ul",
        i: [
          [
            ["Overfitting vs underfitting:", "b"],
            [
              " high variance vs high bias. Fix overfitting with more data,",
              "",
            ],
            [
              " regularization, simpler model, pruning, early stopping. Fix underfitting with a more",
              "",
            ],
            [" complex model or better features.", ""],
          ],
          [
            ["Train / validation / test split", "b"],
            [", and ", ""],
            ["k-fold cross-validation", "b"],
            [".", ""],
          ],
          [
            ["Feature scaling:", "b"],
            [
              " standardization (z-score) and min-max; needed for KNN, SVM, PCA,",
              "",
            ],
            [" gradient-based models, not for trees.", ""],
          ],
          [
            ["Encoding:", "b"],
            [" one-hot, label, ordinal, target encoding.", ""],
          ],
        ],
      },
      { t: "h", lv: 4, x: "Common exam questions, answered", pg: 25 },
      {
        t: "p",
        r: [
          ["EQ55.", "b"],
          [" Work through a decision-tree split with entropy.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " A dataset has 14 samples: 9 yes and 5 no. Parent entropy = -(9/14)log₂(9/14) -",
            "",
          ],
          [
            " (5/14)log₂(5/14) ≈ 0.940. Split on Wind: Weak has 8 samples (6 yes, 2 no), entropy ≈ 0.811;",
            "",
          ],
          [
            " Strong has 6 samples (3 yes, 3 no), entropy = 1.0. Weighted child entropy = (8/14)(0.811) +",
            "",
          ],
          [
            " (6/14)(1.0) ≈ 0.892. Information gain = 0.940 - 0.892 ≈ 0.048. Repeat for every feature and",
            "",
          ],
          [
            " split on the one with the highest gain; recurse until nodes are pure or a stopping rule",
            "",
          ],
          [" applies.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ56.", "b"],
          [" Explain k-means step by step.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " (1) Choose k and initial centroids. (2) Assign each point to its nearest centroid.",
            "",
          ],
          [
            " (3) Recompute each centroid as the mean of its points. (4) Repeat steps 2 and 3 until",
            "",
          ],
          [
            " assignments stop changing. Example: points 1, 2, 3, 10, 11, 12 with k = 2 and starting",
            "",
          ],
          [
            " centroids 1 and 10. Points 1, 2, 3 join centroid 1 and 10, 11, 12 join centroid 10. New centroids:",
            "",
          ],
          [
            " 2 and 11. Reassigning changes nothing, so the algorithm has converged. Limits: needs k,",
            "",
          ],
          [
            " sensitive to initialization and outliers, assumes round clusters.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ57.", "b"],
          [" SVM kernels.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " SVM finds the maximum-margin hyperplane. When classes are not linearly",
            "",
          ],
          [
            " separable, a kernel computes similarity in a higher-dimensional space without explicit",
            "",
          ],
          [
            " transformation (the kernel trick). Linear: for roughly separable high-dimensional data",
            "",
          ],
          [
            " such as text. Polynomial: captures feature interactions of a given degree. RBF (Gaussian):",
            "",
          ],
          [
            " flexible default for non-linear boundaries, controlled by γ and C. Sigmoid: neural-network-",
            "",
          ],
          [" like, rarely used.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ58.", "b"],
          [" Supervised vs unsupervised learning.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Supervised learning trains on labelled data to predict a target (classification",
            "",
          ],
          [
            " such as spam detection, regression such as price prediction). Unsupervised learning",
            "",
          ],
          [
            " finds structure in unlabelled data (clustering customers, dimensionality reduction,",
            "",
          ],
          [
            " anomaly detection). Semi-supervised mixes a few labels with many unlabelled examples;",
            "",
          ],
          [" reinforcement learning learns from rewards.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ59.", "b"],
          [" Compare models for a given problem.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Method: identify the task, data size, feature types, need for interpretability, and",
            "",
          ],
          [
            " speed. Example: predicting house prices from 5,000 rows of tabular data. Start with linear",
            "",
          ],
          [
            " or ridge regression (fast, interpretable baseline), then try random forest and gradient",
            "",
          ],
          [
            " boosting (usually most accurate on tabular data), avoid KNN if there are many features or",
            "",
          ],
          [
            " a large dataset, and skip deep networks unless the data is large. Compare using cross-",
            "",
          ],
          [
            " validation with RMSE or MAE, then choose the simplest model that performs well enough.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Practice:", "b"],
          [
            " fit each model with Scikit-learn on one dataset and compare scores.",
            "",
          ],
        ],
      },
    ],
  },
  {
    id: "p12-4-2-advance-machine-learning",
    title: "4.2 Advance Machine Learning",
    group: "Block 4: Machine Learning",
    blk: "4",
    items: [
      { t: "h", lv: 4, x: "Ensemble methods", pg: 27 },
      {
        t: "ul",
        i: [
          [
            ["Bagging:", "b"],
            [
              " train models on bootstrap samples and average; reduces variance. ",
              "",
            ],
            ["Random", "b"],
            [" ", ""],
            ["forest", "b"],
            [" = bagging + random feature subsets.", ""],
          ],
          [
            ["Boosting:", "b"],
            [
              " train models sequentially, each correcting the previous errors; reduces",
              "",
            ],
            [" bias. ", ""],
            ["AdaBoost", "b"],
            [" reweights samples; ", ""],
            ["Gradient Boosting", "b"],
            [" fits residuals; ", ""],
            ["XGBoost /", "b"],
            [" ", ""],
            ["LightGBM / CatBoost", "b"],
            [" are fast regularized implementations.", ""],
          ],
          [
            ["Stacking:", "b"],
            [" a meta-model learns from the base models' predictions.", ""],
          ],
          [
            ["Voting:", "b"],
            [" hard (majority) or soft (average probabilities).", ""],
          ],
        ],
      },
      { t: "h", lv: 4, x: "Regularization", pg: 27 },
      {
        t: "ul",
        i: [
          [
            ["L1 (Lasso):", "b"],
            [
              " adds λΣ|w|; drives coefficients to zero, gives feature selection.",
              "",
            ],
          ],
          [
            ["L2 (Ridge):", "b"],
            [" adds λΣw²; shrinks coefficients.", ""],
          ],
          [
            ["Elastic Net:", "b"],
            [" combination of both.", ""],
          ],
        ],
      },
      { t: "h", lv: 4, x: "Other advanced topics", pg: 27 },
      {
        t: "ul",
        i: [
          [
            ["Hyperparameter tuning:", "b"],
            [
              " grid search, random search, Bayesian optimization (Optuna).",
              "",
            ],
          ],
          [
            ["Imbalanced data:", "b"],
            [
              " resampling (SMOTE, undersampling), class weights, appropriate",
              "",
            ],
            [" metrics (PR-AUC, F1), threshold tuning.", ""],
          ],
          [
            ["Feature engineering and selection:", "b"],
            [" interactions, binning, log transforms, filter /", ""],
            [
              " wrapper / embedded methods, feature importance, SHAP values.",
              "",
            ],
          ],
          [
            ["Dimensionality reduction:", "b"],
            [" PCA, t-SNE, UMAP, LDA.", ""],
          ],
          [
            ["Anomaly detection:", "b"],
            [" isolation forest, one-class SVM, autoencoders.", ""],
          ],
          [
            ["Recommender systems:", "b"],
            [" collaborative filtering (user-based, item-based), content-", ""],
            [" based, matrix factorization, cold-start problem.", ""],
          ],
          [
            [
              "Semi-supervised and active learning, transfer learning, reinforcement learning",
              "b",
            ],
            [" ", ""],
            ["basics", "b"],
            [" (Q-learning, exploration vs exploitation).", ""],
          ],
          [
            ["Interpretability:", "b"],
            [" feature importance, partial dependence plots, LIME, SHAP.", ""],
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Bias-variance tradeoff:", "b"],
          [
            " Error = Bias² + Variance + Irreducible noise. Complex models have",
            "",
          ],
          [" low bias and high variance.", ""],
        ],
      },
      { t: "h", lv: 4, x: "Evaluation metrics", pg: 27 },
      {
        t: "table",
        rows: [
          [[["Metric", ""]], [["Formula / meaning", ""]], [["Use when", ""]]],
          [
            [["Accuracy", ""]],
            [["(TP + TN) / total", ""]],
            [["Balanced classes", ""]],
          ],
          [
            [["Precision", ""]],
            [["TP / (TP + FP)", ""]],
            [["False positives are costly", ""]],
          ],
          [
            [["Recall", ""]],
            [["TP / (TP + FN)", ""]],
            [["False negatives are costly", ""]],
          ],
          [[["F1", ""]], [["2PR / (P + R)", ""]], [["Balance of both", ""]]],
          [
            [["ROC-AUC", ""]],
            [["TPR vs FPR across thresholds", ""]],
            [["Overall ranking quality", ""]],
          ],
          [
            [["PR-AUC", ""]],
            [["Precision vs recall", ""]],
            [["Imbalanced classes", ""]],
          ],
          [
            [["RMSE / MAE", ""]],
            [["Error magnitude (RMSE penalizes large errors)", ""]],
            [["Regression", ""]],
          ],
          [[["R²", ""]], [["Variance explained", ""]], [["Regression", ""]]],
          [
            [["Silhouette", ""]],
            [["Cluster cohesion vs separation", ""]],
            [["Clustering", ""]],
          ],
        ],
      },
      { t: "h", lv: 4, x: "Common exam questions, answered", pg: 28 },
      {
        t: "p",
        r: [
          ["EQ60.", "b"],
          [" Bagging vs boosting.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Bagging trains models in parallel on bootstrap samples and averages or votes,",
            "",
          ],
          [
            " which reduces variance (random forest). Boosting trains models sequentially, each",
            "",
          ],
          [
            " correcting the previous one's errors, which reduces bias and often gives higher accuracy",
            "",
          ],
          [
            " but can overfit noisy data (AdaBoost, gradient boosting, XGBoost).",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ61.", "b"],
          [" L1 vs L2 regularization.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " L1 (Lasso) adds λΣ|w| to the loss, can shrink some weights exactly to zero, and so",
            "",
          ],
          [
            " performs feature selection. L2 (Ridge) adds λΣw², shrinks all weights smoothly, and",
            "",
          ],
          [
            " handles correlated features well. Elastic Net combines both. Larger λ means a simpler",
            "",
          ],
          [" model.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ62.", "b"],
          [" Compute precision, recall, and F1 from a confusion matrix.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " TP = 50, FP = 10, FN = 5, TN = 35. Precision = 50/(50+10) = 0.833; recall =",
            "",
          ],
          [
            " 50/(50+5) = 0.909; F1 = 2 × 0.833 × 0.909 / (0.833 + 0.909) ≈ 0.870; accuracy = 85/100 = 0.85.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ63.", "b"],
          [" Handling imbalanced data.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Use stratified splits; choose metrics such as F1, PR-AUC, and recall instead of",
            "",
          ],
          [
            " accuracy; apply class weights; resample (oversample the minority with SMOTE or",
            "",
          ],
          [
            " undersample the majority, only on training data); tune the decision threshold; use",
            "",
          ],
          [
            " ensemble methods designed for imbalance; and consider collecting more minority data or",
            "",
          ],
          [" treating the problem as anomaly detection.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ64.", "b"],
          [" Why does a random forest beat a single tree?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " A single deep tree has low bias but high variance and overfits. A random forest",
            "",
          ],
          [
            " averages many trees built on bootstrap samples with random feature subsets; because",
            "",
          ],
          [
            " the trees' errors are only partly correlated, averaging cancels much of the variance while",
            "",
          ],
          [
            " bias stays low. It is also more robust to noise and gives feature importances.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Practice:", "b"],
          [
            " tune a random forest and XGBoost with cross-validation; apply SMOTE to an",
            "",
          ],
          [" imbalanced dataset.", ""],
        ],
      },
    ],
  },
  {
    id: "p13-4-3-ml-pipelines",
    title: "4.3 ML Pipelines",
    group: "Block 4: Machine Learning",
    blk: "4",
    items: [
      {
        t: "p",
        r: [
          ["Stages of an ML pipeline:", "b"],
          [
            " data ingestion → validation → cleaning → feature engineering →",
            "",
          ],
          [
            " training → evaluation → deployment → monitoring → retraining.",
            "",
          ],
        ],
      },
      { t: "h", lv: 4, x: "Scikit-learn Pipeline", pg: 29 },
      {
        t: "code",
        x: "from sklearn.pipeline import Pipeline\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.model_selection import GridSearchCV\nnum_pipe = Pipeline([('imp', SimpleImputer(strategy='median')),\n                     ('sc', StandardScaler())])\ncat_pipe = Pipeline([('imp', SimpleImputer(strategy='most_frequent')),\n                     ('oh', OneHotEncoder(handle_unknown='ignore'))])\npre = ColumnTransformer([('num', num_pipe, num_cols),\n                         ('cat', cat_pipe, cat_cols)])\nmodel = Pipeline([('pre', pre), ('clf', RandomForestClassifier())])\ngrid = GridSearchCV(model, {'clf__n_estimators': [100, 300]}, cv=5)\ngrid.fit(X_train, y_train)",
      },
      { t: "h", lv: 4, x: "Key ideas", pg: 29 },
      {
        t: "ul",
        i: [
          [
            ["Data leakage:", "b"],
            [
              " information from test data or the future leaks into training (for example",
              "",
            ],
            [
              " scaling before splitting). Pipelines prevent this by fitting transformers on training",
              "",
            ],
            [" folds only.", ""],
          ],
          [
            ["Reproducibility:", "b"],
            [" fixed seeds, versioned data and code, saved artifacts (", ""],
            ["joblib", "c"],
            [",", ""],
            [" ", ""],
            ["pickle", "c"],
            [", ONNX).", ""],
          ],
          [
            ["Experiment tracking and versioning:", "b"],
            [" MLflow, DVC, Weights & Biases, model registry.", ""],
          ],
          [
            ["Deployment:", "b"],
            [
              " batch vs real-time inference; REST API (FastAPI/Flask), Docker",
              "",
            ],
            [" containers, cloud endpoints.", ""],
          ],
          [
            ["MLOps:", "b"],
            [
              " CI/CD for ML, automated retraining, feature stores, orchestration (Airflow,",
              "",
            ],
            [" Kubeflow).", ""],
          ],
          [
            ["Monitoring:", "b"],
            [
              " data drift (input distribution changes), concept drift (input-output",
              "",
            ],
            [
              " relationship changes), performance decay, alerts, A/B and shadow deployment.",
              "",
            ],
          ],
        ],
      },
      { t: "h", lv: 4, x: "Common exam questions, answered", pg: 30 },
      {
        t: "p",
        r: [
          ["EQ65.", "b"],
          [" Why use pipelines?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " A pipeline chains preprocessing and the model into one object, so the same",
            "",
          ],
          [
            " steps run in training and prediction, transformers are fit only on training data (preventing",
            "",
          ],
          [
            " leakage), cross-validation and grid search apply to the whole workflow, and the work is",
            "",
          ],
          [" reproducible and easy to deploy.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ66.", "b"],
          [" Define data leakage with an example.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Leakage is when information from outside the training data (test data or the",
            "",
          ],
          [
            " future) influences model training, giving unrealistically good scores. Example: scaling or",
            "",
          ],
          [
            " imputing on the full dataset before the train/test split, or including a feature such as",
            "",
          ],
          [
            ' "refund issued" when predicting whether a customer will cancel. Prevent it by splitting',
            "",
          ],
          [
            " first, fitting transformers on training folds only, and checking features for target proxies.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ67.", "b"],
          [" Data drift vs concept drift.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Data drift: the distribution of the inputs changes (customers become younger)",
            "",
          ],
          [
            " while the relationship to the target may stay the same. Concept drift: the relationship",
            "",
          ],
          [
            " between inputs and target changes (fraud patterns evolve). Detect with distribution",
            "",
          ],
          [
            " tests (PSI, KS) and tracking of model performance, and respond by retraining.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ68.", "b"],
          [" Steps from notebook to production.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Clean the notebook into modular code; build a reproducible pipeline with fixed",
            "",
          ],
          [
            " versions and seeds; add tests; version data, code, and model; save the model; wrap it in an",
            "",
          ],
          [
            " API (FastAPI) or a batch job; containerize with Docker; deploy through CI/CD to a cloud",
            "",
          ],
          [
            " service; add logging, monitoring, and drift alerts; and plan retraining and rollback.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Practice:", "b"],
          [
            " build one end-to-end pipeline (load, preprocess, tune, evaluate, save, serve with",
            "",
          ],
          [" a small API).", ""],
        ],
      },
    ],
  },
  {
    id: "p14-5-1-neural-network-architectures-and-d",
    title: "5.1 Neural Network Architectures and Deep Learning Foundations",
    group: "Block 5: Deep Learning, Vision, Language and Time Series",
    blk: "5",
    items: [
      { t: "h", lv: 4, x: "Building blocks", pg: 31 },
      {
        t: "ul",
        i: [
          [
            ["Perceptron:", "b"],
            [
              " weighted sum plus bias passed through an activation. A single",
              "",
            ],
            [
              " perceptron solves only linearly separable problems (it cannot learn XOR).",
              "",
            ],
          ],
          [
            ["Multilayer perceptron (MLP):", "b"],
            [" input, hidden, and output layers; universal", ""],
            [" approximation.", ""],
          ],
          [
            ["Forward pass:", "b"],
            [" compute outputs layer by layer. ", ""],
            ["Backpropagation:", "b"],
            [" use the chain rule to", ""],
            [
              " compute gradients of the loss with respect to every weight, then update by gradient",
              "",
            ],
            [" descent.", ""],
          ],
        ],
      },
      { t: "h", lv: 4, x: "Activation functions", pg: 31 },
      {
        t: "table",
        rows: [
          [[["Function", ""]], [["Formula / range", ""]], [["Notes", ""]]],
          [
            [["Sigmoid", ""]],
            [["1/(1+e⁻ˣ), (0,1)", ""]],
            [
              ["Output for binary classification; vanishing", ""],
              [" gradient", ""],
            ],
          ],
          [
            [["Tanh", ""]],
            [
              ["(eˣ-e⁻ˣ)/(eˣ+e⁻ˣ),", ""],
              [" (-1,1)", ""],
            ],
            [["Zero-centred; still vanishes", ""]],
          ],
          [
            [["ReLU", ""]],
            [["max(0, x)", ""]],
            [
              ["Default for hidden layers; dying ReLU", ""],
              [" problem", ""],
            ],
          ],
          [
            [
              ["Leaky ReLU / ELU /", ""],
              [" GELU", ""],
            ],
            [["Small slope for x<0", ""]],
            [["Fixes dying ReLU", ""]],
          ],
          [
            [["Softmax", ""]],
            [["eˣᵢ / Σeˣⱼ", ""]],
            [["Multi-class output probabilities", ""]],
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Loss functions:", "b"],
          [
            " MSE and MAE (regression), binary cross-entropy, categorical cross-",
            "",
          ],
          [" entropy, hinge loss, Huber loss.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Optimizers:", "b"],
          [" SGD, mini-batch GD, Momentum, RMSprop, Adagrad, ", ""],
          ["Adam", "b"],
          [" (momentum +", ""],
          [
            " adaptive learning rates). Learning-rate schedules and warm-up.",
            "",
          ],
        ],
      },
      { t: "h", lv: 4, x: "Training problems and fixes", pg: 31 },
      {
        t: "ul",
        i: [
          [
            ["Vanishing / exploding gradients:", "b"],
            [" ReLU, proper initialization (Xavier, He), batch", ""],
            [" normalization, residual connections, gradient clipping.", ""],
          ],
          [
            ["Overfitting:", "b"],
            [
              " dropout, L1/L2 weight decay, early stopping, data augmentation, more",
              "",
            ],
            [" data.", ""],
          ],
          [
            ["Batch normalization:", "b"],
            [
              " normalizes layer inputs per mini-batch; faster, more stable",
              "",
            ],
            [" training.", ""],
          ],
          [
            ["Hyperparameters:", "b"],
            [
              " learning rate (most important), batch size, epochs, layers, units.",
              "",
            ],
          ],
        ],
      },
      { t: "h", lv: 4, x: "Architecture overview", pg: 32 },
      {
        t: "table",
        rows: [
          [[["Architecture", ""]], [["Key idea", ""]], [["Typical use", ""]]],
          [
            [["ANN / MLP", ""]],
            [["Fully connected layers", ""]],
            [["Tabular data", ""]],
          ],
          [
            [["CNN", ""]],
            [
              ["Convolution filters share weights over", ""],
              [" space", ""],
            ],
            [["Images", ""]],
          ],
          [
            [["RNN", ""]],
            [
              ["Hidden state carries information", ""],
              [" through time", ""],
            ],
            [["Sequences", ""]],
          ],
          [
            [["LSTM / GRU", ""]],
            [
              ["Gates control memory, reduce", ""],
              [" vanishing gradients", ""],
            ],
            [["Text, time series, speech", ""]],
          ],
          [
            [["Autoencoder", ""]],
            [
              ["Encoder compresses, decoder", ""],
              [" reconstructs", ""],
            ],
            [
              ["Denoising, anomaly detection,", ""],
              [" embeddings", ""],
            ],
          ],
          [
            [["VAE", ""]],
            [["Probabilistic latent space", ""]],
            [["Generation", ""]],
          ],
          [
            [["GAN", ""]],
            [
              ["Generator vs discriminator in a", ""],
              [" minimax game", ""],
            ],
            [["Image synthesis", ""]],
          ],
          [
            [["Transformer", ""]],
            [["Self-attention, no recurrence", ""]],
            [["NLP, vision, most modern models", ""]],
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["LSTM gates:", "b"],
          [
            " forget gate (what to discard), input gate (what to store), output gate (what",
            "",
          ],
          [" to expose); plus a cell state that acts as long-term memory.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Self-attention:", "b"],
          [
            " Attention(Q, K, V) = softmax(QKᵀ / √dₖ) V. Multi-head attention runs",
            "",
          ],
          [
            " several attention operations in parallel; positional encoding injects word order; encoder-",
            "",
          ],
          [" decoder structure.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Frameworks:", "b"],
          [
            " Keras/TensorFlow and PyTorch; know how to define a model, compile",
            "",
          ],
          [" (optimizer, loss, metrics), fit, evaluate, and save.", ""],
        ],
      },
      {
        t: "code",
        x: "import tensorflow as tf\nmodel = tf.keras.Sequential([\n    tf.keras.layers.Dense(64, activation='relu', input_shape=(20,)),\n    tf.keras.layers.Dropout(0.3),\n    tf.keras.layers.Dense(1, activation='sigmoid')\n])\nmodel.compile(optimizer='adam', loss='binary_crossentropy', metrics=\n['accuracy'])\nmodel.fit(X_train, y_train, epochs=20, validation_split=0.2)",
      },
      { t: "h", lv: 4, x: "Common exam questions, answered", pg: 33 },
      {
        t: "p",
        r: [
          ["EQ69.", "b"],
          [" Derive or explain backpropagation.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Backpropagation computes the gradient of the loss with respect to every weight",
            "",
          ],
          [
            " using the chain rule, then gradient descent updates the weights. For one neuron: z = w·x +",
            "",
          ],
          [
            " b, a = σ(z), loss L = ½(a − y)². Then ∂L/∂w = (a − y) · σ′(z) · x and ∂L/∂b = (a − y) · σ′(z). In a",
            "",
          ],
          [
            " deeper network, the error signal at layer l is δˡ = ((Wˡ⁺¹)ᵀ δˡ⁺¹) ⊙ σ′(zˡ), and ∂L/∂Wˡ = δˡ",
            "",
          ],
          [
            " (aˡ⁻¹)ᵀ. Steps: forward pass and loss → backward pass computing δ from the output layer",
            "",
          ],
          [
            " to the input layer → update W ← W − η ∂L/∂W → repeat over mini-batches.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ70.", "b"],
          [" Compare RNN, LSTM, and GRU.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " A plain RNN passes a hidden state from step to step; it is simple but suffers",
            "",
          ],
          [
            " vanishing gradients and forgets long-range information. An LSTM adds a cell state and",
            "",
          ],
          [
            " three gates (forget, input, output), capturing long dependencies at higher cost (more",
            "",
          ],
          [
            " parameters). A GRU merges these into two gates (update and reset) with no separate cell",
            "",
          ],
          [
            " state: fewer parameters, faster training, and often similar accuracy to an LSTM.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ71.", "b"],
          [" Why did Transformers replace RNNs?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Transformers process all tokens in parallel (RNNs are sequential), so they train",
            "",
          ],
          [
            " much faster on GPUs. Self-attention connects any two positions directly, so long-range",
            "",
          ],
          [
            " dependencies are easy to learn, while RNN signals must travel step by step and fade.",
            "",
          ],
          [
            " Transformers also scale well with data and parameters, which enabled large pretrained",
            "",
          ],
          [
            " models (BERT, GPT). The cost is O(n²) attention memory in sequence length.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ72.", "b"],
          [" Draw and explain a CNN.", ""],
        ],
      },
      { t: "p", r: [["Answer:", "b"]] },
      {
        t: "code",
        x: "Image → [Conv + ReLU] → [Pool] → [Conv + ReLU] → [Pool] → Flatten → [Dense] → \nSoftmax → Class\n 32×32×3   28×28×16    14×14×16    10×10×32     5×5×32     800        128       \n10",
      },
      {
        t: "p",
        r: [
          [
            "Convolution layers slide small filters over the image to detect local features (edges, then",
            "",
          ],
          [
            " textures, then parts); ReLU adds non-linearity; pooling shrinks the maps and gives small",
            "",
          ],
          [
            " translation invariance; flatten turns the maps into a vector; dense layers combine",
            "",
          ],
          [
            " features; softmax outputs class probabilities. Weight sharing and local connectivity keep",
            "",
          ],
          [" the parameter count small.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ73.", "b"],
          [" Draw and explain an LSTM cell.", ""],
        ],
      },
      { t: "p", r: [["Answer:", "b"]] },
      {
        t: "code",
        x: " c(t-1) ──×(forget f)──+──────────────→ c(t)\n                       ↑                  │ tanh\n               ×(input i · candidate c̃)   ↓\n h(t-1),x(t) → gates f, i, c̃, o       ×(output o) → h(t)",
      },
      {
        t: "p",
        r: [
          [
            "With [h, x] the concatenated previous hidden state and input: f = σ(W_f[h, x] + b_f)",
            "",
          ],
          [
            " decides what to erase from memory; i = σ(W_i[h, x] + b_i) decides what to write; c̃ =",
            "",
          ],
          [
            " tanh(W_c[h, x] + b_c) is the candidate content; the new cell state is c(t) = f ⊙ c(t−1) + i ⊙",
            "",
          ],
          [
            " c̃; o = σ(W_o[h, x] + b_o) decides what to expose; and h(t) = o ⊙ tanh(c(t)). The additive",
            "",
          ],
          [" cell-state update lets gradients flow over long spans.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ74.", "b"],
          [" Vanishing gradient problem and solutions.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " In deep networks or long sequences, repeated multiplication of derivatives",
            "",
          ],
          [
            " smaller than 1 (sigmoid and tanh derivatives are at most 0.25 and 1) makes gradients",
            "",
          ],
          [
            " shrink toward zero, so early layers barely learn. Solutions: ReLU-family activations, careful",
            "",
          ],
          [
            " initialization (He, Xavier), batch normalization, residual (skip) connections, LSTM or GRU",
            "",
          ],
          [
            " gates for sequences, and gradient clipping for the opposite problem of exploding",
            "",
          ],
          [" gradients.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Practice:", "b"],
          [
            " build an MLP on tabular data and plot training vs validation loss.",
            "",
          ],
        ],
      },
    ],
  },
  {
    id: "p15-5-2-computer-vision",
    title: "5.2 Computer Vision",
    group: "Block 5: Deep Learning, Vision, Language and Time Series",
    blk: "5",
    items: [
      {
        t: "p",
        r: [
          ["Image basics:", "b"],
          [
            " pixels, channels (grayscale 1, RGB 3), resolution, normalization, colour",
            "",
          ],
          [" spaces (RGB, HSV, grayscale), histograms.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Classical techniques:", "b"],
          [" filtering (blur, Gaussian), edge detection (Sobel, Canny),", ""],
          [
            " thresholding, morphological operations, feature detectors (SIFT, SURF, ORB, HOG),",
            "",
          ],
          [" contour detection. Library: OpenCV.", ""],
        ],
      },
      { t: "h", lv: 4, x: "CNN fundamentals", pg: 34 },
      {
        t: "ul",
        i: [
          [
            ["Convolution layer:", "b"],
            [
              " filters slide over the image to produce feature maps; parameters:",
              "",
            ],
            [" kernel size, stride, padding.", ""],
          ],
          [
            ["Output size:", "b"],
            [" (W - F + 2P) / S + 1.", ""],
          ],
          [
            ["Pooling:", "b"],
            [
              " max or average pooling reduces size and gives translation tolerance.",
              "",
            ],
          ],
          [
            ["Typical stack:", "b"],
            [" Conv → ReLU → Pool → (repeat) → Flatten → Dense → Softmax.", ""],
          ],
          [
            [
              "Why CNNs beat fully connected nets on images: local connectivity, weight sharing,",
              "",
            ],
            [
              " fewer parameters, hierarchical features (edges → textures → objects).",
              "",
            ],
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Landmark architectures:", "b"],
          [" LeNet, AlexNet, VGG (deep stacks of 3×3 convs),", ""],
          [" GoogLeNet/Inception (parallel filters), ", ""],
          ["ResNet", "b"],
          [" (skip connections solve degradation),", ""],
          [
            " MobileNet (depthwise separable convs), EfficientNet, Vision Transformer (ViT).",
            "",
          ],
        ],
      },
      { t: "h", lv: 4, x: "Tasks", pg: 35 },
      {
        t: "ul",
        i: [
          [
            ["Classification:", "b"],
            [" one label per image.", ""],
          ],
          [
            ["Object detection:", "b"],
            [
              " boxes plus labels; two-stage (R-CNN, Fast/Faster R-CNN) vs one-",
              "",
            ],
            [" stage (YOLO, SSD). Metrics: IoU, mAP; non-max suppression.", ""],
          ],
          [
            ["Segmentation:", "b"],
            [
              " semantic (class per pixel; U-Net, FCN), instance (Mask R-CNN),",
              "",
            ],
            [" panoptic.", ""],
          ],
          [
            ["Others:", "b"],
            [
              " face recognition, OCR, pose estimation, image captioning, generation (GANs,",
              "",
            ],
            [" diffusion models).", ""],
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Practical techniques:", "b"],
          [" ", ""],
          ["transfer learning", "b"],
          [" (reuse pretrained weights, freeze early layers,", ""],
          [" fine-tune later ones), ", ""],
          ["data augmentation", "b"],
          [" (flip, rotate, crop, colour jitter), regularization,", ""],
          [" class imbalance handling.", ""],
        ],
      },
      { t: "h", lv: 4, x: "Common exam questions, answered", pg: 35 },
      {
        t: "p",
        r: [
          ["EQ75.", "b"],
          [" Compute convolution output size and parameter count.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Output size = (W − F + 2P)/S + 1. Input 224×224×3, 7×7 filters, 64 filters, stride 2,",
            "",
          ],
          [
            " padding 3: (224 − 7 + 6)/2 + 1 = 112.5, rounded down to 112, so the output is 112×112×64.",
            "",
          ],
          [
            " Parameters = (F × F × C_in + 1) × C_out = (7 × 7 × 3 + 1) × 64 = 148 × 64 = 9,472. Pooling",
            "",
          ],
          [" layers have no learnable parameters.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ76.", "b"],
          [" Role of pooling.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Pooling summarizes each small window (max or average) to shrink the feature",
            "",
          ],
          [
            " maps. This lowers computation and parameters, grows the receptive field, gives some",
            "",
          ],
          [
            " tolerance to small shifts, and reduces overfitting. Max pooling keeps the strongest",
            "",
          ],
          [
            " activation; global average pooling can replace the flatten step.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ77.", "b"],
          [" ResNet skip connection.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " A residual block outputs F(x) + x: the input is added to the block's output, so the",
            "",
          ],
          [
            " block only learns the residual F(x). The identity path gives gradients a direct route back,",
            "",
          ],
          [
            " which fixes the degradation problem where plain very deep networks got worse, and",
            "",
          ],
          [" allows networks with 50, 101, or more layers to train.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ78.", "b"],
          [" YOLO vs R-CNN.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " R-CNN family (R-CNN, Fast, Faster R-CNN) is two-stage: first propose regions,",
            "",
          ],
          [
            " then classify and refine each; accurate, especially for small objects, but slower. YOLO is",
            "",
          ],
          [
            " one-stage: it divides the image into a grid and predicts boxes and classes in a single pass;",
            "",
          ],
          [
            " very fast and suitable for real-time use, historically a little less accurate on small or",
            "",
          ],
          [
            " crowded objects. Both use IoU and non-max suppression and are scored with mAP.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ79.", "b"],
          [" Explain transfer learning.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Reuse a model pretrained on a large dataset (ImageNet) for a new task with little",
            "",
          ],
          [
            " data. Steps: load the pretrained backbone, replace the final classifier with one for your",
            "",
          ],
          [
            " classes, freeze the early layers (generic features), train the new head, then optionally",
            "",
          ],
          [
            " unfreeze later layers and fine-tune with a small learning rate. It saves data, time, and",
            "",
          ],
          [" compute and usually improves accuracy.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ80.", "b"],
          [" IoU calculation.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " IoU = area of overlap / area of union. Box A (0,0)–(4,4) and box B (2,2)–(6,6) each",
            "",
          ],
          [
            " have area 16; the overlap is (2,2)–(4,4) with area 4; union = 16 + 16 − 4 = 28. IoU = 4/28 ≈",
            "",
          ],
          [
            " 0.14. A detection is usually counted correct when IoU is at least 0.5.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Practice:", "b"],
          [
            " fine-tune a pretrained ResNet or MobileNet on a small dataset with",
            "",
          ],
          [" augmentation.", ""],
        ],
      },
    ],
  },
  {
    id: "p16-5-3-natural-language-processing-and-na",
    title: "5.3 Natural Language Processing and Natural Text Understanding",
    group: "Block 5: Deep Learning, Vision, Language and Time Series",
    blk: "5",
    items: [
      {
        t: "p",
        r: [
          ["Text preprocessing:", "b"],
          [
            " lowercasing, tokenization (word, subword: BPE, WordPiece), stop-",
            "",
          ],
          [
            " word removal, stemming (crude suffix chopping) vs lemmatization (dictionary-based),",
            "",
          ],
          [" POS tagging, n-grams, regex cleaning.", ""],
        ],
      },
      { t: "h", lv: 4, x: "Text representation", pg: 36 },
      {
        t: "ul",
        i: [
          [
            ["Bag of words", "b"],
            [" and ", ""],
            ["TF-IDF:", "b"],
            [" TF-IDF = TF × log(N / DF); high for terms frequent in a", ""],
            [" document but rare across documents.", ""],
          ],
          [
            ["Static embeddings:", "b"],
            [" Word2Vec (CBOW, Skip-gram), GloVe, FastText; capture", ""],
            [" similarity, e.g. king - man + woman ≈ queen.", ""],
          ],
          [
            ["Contextual embeddings:", "b"],
            [" ELMo, BERT, GPT; the same word gets different vectors by", ""],
            [" context.", ""],
          ],
          [
            ["Similarity measures:", "b"],
            [" cosine similarity, Jaccard.", ""],
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Classical NLP models:", "b"],
          [
            " Naive Bayes and logistic regression on TF-IDF, n-gram language",
            "",
          ],
          [
            " models, HMMs and CRFs for sequence labelling, LDA topic modelling.",
            "",
          ],
        ],
      },
      { t: "h", lv: 4, x: "Neural NLP", pg: 37 },
      {
        t: "ul",
        i: [
          [
            [
              "RNN/LSTM/GRU, seq2seq with encoder-decoder, attention mechanism.",
              "",
            ],
          ],
          [
            ["Transformers:", "b"],
            [
              " BERT (bidirectional encoder, masked language modelling, good for",
              "",
            ],
            [
              " understanding), GPT (decoder, autoregressive, good for generation), T5/BART",
              "",
            ],
            [" (encoder-decoder).", ""],
          ],
          [
            ["Pretrain then fine-tune", "b"],
            [" paradigm; prompt engineering; retrieval-augmented", ""],
            [" generation (RAG); parameter-efficient fine-tuning (LoRA).", ""],
          ],
        ],
      },
      { t: "h", lv: 4, x: "Tasks (Natural Text Understanding)", pg: 37 },
      {
        t: "ul",
        i: [
          [["Text classification, sentiment analysis, spam detection", ""]],
          [
            [
              "Named entity recognition (NER), POS tagging, dependency parsing",
              "",
            ],
          ],
          [
            [
              "Machine translation, summarization (extractive vs abstractive)",
              "",
            ],
          ],
          [
            [
              "Question answering, reading comprehension, natural language inference",
              "",
            ],
          ],
          [
            [
              "Semantic similarity, information extraction, coreference resolution",
              "",
            ],
          ],
          [["Chatbots and dialogue systems", ""]],
        ],
      },
      {
        t: "p",
        r: [
          ["Metrics:", "b"],
          [
            " accuracy and F1 (classification), BLEU (translation), ROUGE (summarization),",
            "",
          ],
          [" perplexity (language models), exact match / F1 (QA).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Libraries:", "b"],
          [" NLTK, spaCy, Gensim, Hugging Face Transformers.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Challenges:", "b"],
          [
            " ambiguity, sarcasm, out-of-vocabulary words, bias, low-resource languages,",
            "",
          ],
          [" hallucination in generative models.", ""],
        ],
      },
      { t: "h", lv: 4, x: "Common exam questions, answered", pg: 37 },
      {
        t: "p",
        r: [
          ["EQ81.", "b"],
          [" Stemming vs lemmatization.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            ' Stemming chops word endings with rules and may give non-words ("studies" →',
            "",
          ],
          [
            ' "studi", "better" stays "better"); it is fast but crude. Lemmatization uses a dictionary and',
            "",
          ],
          [
            ' the part of speech to return the real base form ("studies" → "study", "better" → "good"); it',
            "",
          ],
          [" is slower but more accurate.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ82.", "b"],
          [" TF-IDF calculation.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " TF-IDF = TF × IDF, where TF = term count / words in the document and IDF =",
            "",
          ],
          [
            ' log(N / DF). Example: a corpus of N = 4 documents; the word "data" appears in DF = 2 of',
            "",
          ],
          [
            ' them; in one document "data" occurs 3 times in 10 words. TF = 0.3; IDF = log₁₀(4/2) = 0.301;',
            "",
          ],
          [
            " TF-IDF = 0.3 × 0.301 ≈ 0.090. A word in every document gets IDF = 0, so common words",
            "",
          ],
          [" score low.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ83.", "b"],
          [" Word2Vec vs BERT.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Word2Vec (CBOW or skip-gram) learns one fixed vector per word from local",
            "",
          ],
          [
            ' context, so "bank" has the same vector in every sentence. BERT is a bidirectional',
            "",
          ],
          [
            " Transformer that produces a different, context-dependent vector for each occurrence, so",
            "",
          ],
          [
            ' "river bank" and "bank account" differ. BERT is much larger and can be fine-tuned for',
            "",
          ],
          [" many tasks.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ84.", "b"],
          [" Why does attention help?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Attention lets the model weigh every input position when producing each",
            "",
          ],
          [
            " output, focusing on the relevant words however far apart they are. It removes the fixed-",
            "",
          ],
          [
            " size bottleneck of encoder-decoder RNNs, handles long sentences, runs in parallel, and",
            "",
          ],
          [
            " gives interpretable weights (for example aligning words in translation).",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ85.", "b"],
          [" BERT vs GPT.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " BERT is an encoder trained with masked language modelling (predict hidden",
            "",
          ],
          [
            " words using left and right context): strong for understanding tasks such as classification,",
            "",
          ],
          [
            " NER, and question answering. GPT is a decoder trained autoregressively (predict the next",
            "",
          ],
          [
            " token using only the left context): strong for text generation, dialogue, and, at scale, few-",
            "",
          ],
          [" shot tasks. T5 and BART combine encoder and decoder.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ86.", "b"],
          [" Build a sentiment pipeline.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Steps: load labelled reviews → clean text → split into train and test → vectorize",
            "",
          ],
          [
            " (TF-IDF or a Transformer) → train a classifier → evaluate with accuracy, precision, recall,",
            "",
          ],
          [" and F1 → save the model. Classic version:", ""],
        ],
      },
      {
        t: "code",
        x: "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.metrics import classification_report\nclf = make_pipeline(TfidfVectorizer(ngram_range=(1, 2), \nstop_words='english'),\n                    LogisticRegression(max_iter=1000))\nclf.fit(X_train, y_train)\nprint(classification_report(y_test, clf.predict(X_test)))",
      },
      {
        t: "p",
        r: [
          [
            "For better accuracy, fine-tune a pretrained model such as DistilBERT with the Hugging",
            "",
          ],
          [" Face ", ""],
          ["Trainer", "c"],
          [" (see Part B).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Practice:", "b"],
          [
            " build a TF-IDF + logistic regression sentiment classifier, then fine-tune a small",
            "",
          ],
          [" BERT model and compare.", ""],
        ],
      },
    ],
  },
  {
    id: "p17-5-4-time-series-analysis",
    title: "5.4 Time Series Analysis",
    group: "Block 5: Deep Learning, Vision, Language and Time Series",
    blk: "5",
    items: [
      {
        t: "p",
        r: [
          ["Components:", "b"],
          [
            " trend, seasonality, cyclic patterns, noise (irregular). Additive: y = T + S + R;",
            "",
          ],
          [" multiplicative: y = T × S × R.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Stationarity:", "b"],
          [
            " constant mean, variance, and autocovariance over time. Test with ",
            "",
          ],
          ["ADF", "b"],
          [" (null:", ""],
          [" non-stationary) and ", ""],
          ["KPSS", "b"],
          [" (null: stationary). Make stationary by differencing, log", ""],
          [" transform, or detrending.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Diagnostics:", "b"],
          [
            " ACF (autocorrelation) and PACF (partial autocorrelation) plots,",
            "",
          ],
          [" decomposition (STL), rolling statistics.", ""],
        ],
      },
      { t: "h", lv: 4, x: "Model identification with ACF/PACF", pg: 39 },
      {
        t: "table",
        rows: [
          [[["Pattern", ""]], [["Suggests", ""]]],
          [[["PACF cuts off after lag p, ACF decays", ""]], [["AR(p)", ""]]],
          [[["ACF cuts off after lag q, PACF decays", ""]], [["MA(q)", ""]]],
          [[["Both decay", ""]], [["ARMA(p, q)", ""]]],
        ],
      },
      { t: "h", lv: 4, x: "Models", pg: 39 },
      {
        t: "ul",
        i: [
          [["Naive and moving average baselines.", "b"]],
          [
            ["Exponential smoothing:", "b"],
            [
              " simple (level), Holt (level + trend), Holt-Winters (level +",
              "",
            ],
            [" trend + seasonality).", ""],
          ],
          [
            ["AR, MA, ARMA, ARIMA(p, d, q):", "b"],
            [" p = autoregressive order, d = differencing, q =", ""],
            [" moving-average order. ", ""],
            ["SARIMA", "b"],
            [" adds seasonal terms; ", ""],
            ["SARIMAX", "b"],
            [" adds external", ""],
            [" variables.", ""],
          ],
          [
            ["Others:", "b"],
            [" Prophet, VAR (multivariate), GARCH (volatility).", ""],
          ],
          [
            ["ML and DL:", "b"],
            [
              " lag features with random forest or XGBoost, LSTM/GRU, 1D CNN,",
              "",
            ],
            [" Temporal Fusion Transformer.", ""],
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Evaluation:", "b"],
          [" MAE, RMSE, MAPE, sMAPE, MASE. Use ", ""],
          ["time-ordered splits", "b"],
          [" or walk-forward", ""],
          [
            " validation, never random shuffling (that causes leakage). Check residuals for white noise",
            "",
          ],
          [" (Ljung-Box test).", ""],
        ],
      },
      {
        t: "code",
        x: "from statsmodels.tsa.arima.model import ARIMA\nfrom statsmodels.tsa.stattools import adfuller\nprint(adfuller(series)[1])            # p-value < 0.05 -> stationary\nfit = ARIMA(series, order=(1, 1, 1)).fit()\nforecast = fit.forecast(steps=12)",
      },
      { t: "h", lv: 4, x: "Common exam questions, answered", pg: 40 },
      {
        t: "p",
        r: [
          ["EQ87.", "b"],
          [" Define stationarity and how to achieve it.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " A stationary series has constant mean, constant variance, and autocovariance",
            "",
          ],
          [
            " that depends only on the lag, not on time; models such as ARMA assume it. Check with",
            "",
          ],
          [
            " plots, rolling statistics, and the ADF test (null: non-stationary) or KPSS test (null:",
            "",
          ],
          [
            " stationary). Achieve it by differencing (first difference removes trend, seasonal",
            "",
          ],
          [
            " difference at lag m removes seasonality), log or Box-Cox transforms (stabilize variance),",
            "",
          ],
          [" and detrending.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ88.", "b"],
          [" Identify ARIMA orders from ACF/PACF plots.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " First choose d, the number of differences needed for stationarity. Then: PACF",
            "",
          ],
          [
            " cuts off after lag p while the ACF decays gradually → AR(p). ACF cuts off after lag q while",
            "",
          ],
          [
            " the PACF decays → MA(q). Both decay → mixed ARMA(p, q). Example: PACF significant at",
            "",
          ],
          [
            " lags 1 and 2 only, ACF decaying, with one difference applied → ARIMA(2, 1, 0). Confirm by",
            "",
          ],
          [
            " comparing AIC/BIC and checking that residuals are white noise.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ89.", "b"],
          [" Holt-Winters.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Triple exponential smoothing with level, trend, and seasonality. Additive form",
            "",
          ],
          [
            " with season length m: level ℓₜ = α(yₜ − sₜ₋ₘ) + (1 − α)(ℓₜ₋₁ + bₜ₋₁); trend bₜ = β(ℓₜ − ℓₜ₋₁) + (1 −",
            "",
          ],
          [
            " β)bₜ₋₁; season sₜ = γ(yₜ − ℓₜ) + (1 − γ)sₜ₋ₘ; forecast ŷₜ₊ₕ = ℓₜ + h·bₜ + sₜ₊ₕ₋ₘ. Use the",
            "",
          ],
          [
            " multiplicative form when seasonal swings grow with the level. Smoothing parameters α, β,",
            "",
          ],
          [" γ lie between 0 and 1.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ90.", "b"],
          [" Why is a random train-test split wrong for time series?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Observations are ordered and dependent. A random split lets the model train on",
            "",
          ],
          [
            " future points and test on past ones (leakage) and breaks the autocorrelation, giving",
            "",
          ],
          [
            " overoptimistic results. Use a chronological split or walk-forward validation",
            "",
          ],
          [" (", ""],
          ["TimeSeriesSplit", "c"],
          ["), always training on the past and testing on the future.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ91.", "b"],
          [" LSTM for forecasting.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Scale the series, then build supervised windows: the previous 12 values form the",
            "",
          ],
          [
            " input and the next value (or next several) is the target. Reshape to (samples, timesteps,",
            "",
          ],
          [
            " features), train an LSTM layer plus a dense output with MSE loss, validate chronologically,",
            "",
          ],
          [" and forecast recursively or directly.", ""],
        ],
      },
      {
        t: "code",
        x: "import tensorflow as tf\nmodel = tf.keras.Sequential([\n    tf.keras.layers.LSTM(32, input_shape=(12, 1)),\n    tf.keras.layers.Dense(1)])\nmodel.compile(optimizer='adam', loss='mse')\nmodel.fit(X_train, y_train, epochs=30, validation_data=(X_val, y_val))",
      },
      {
        t: "p",
        r: [
          [
            "Always compare against naive, seasonal-naive, and ARIMA baselines; LSTMs help most",
            "",
          ],
          [
            " with multiple inputs and non-linear patterns, and may not beat simpler models on short",
            "",
          ],
          [" series.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Practice:", "b"],
          [
            " forecast a monthly sales series with ARIMA, Holt-Winters, and an LSTM, then",
            "",
          ],
          [" compare RMSE.", ""],
        ],
      },
    ],
  },
  {
    id: "p18-6-1-fundamentals",
    title: "6.1 Fundamentals",
    group: "Block 6: Cloud Technology",
    blk: "6",
    items: [
      {
        t: "ul",
        i: [
          [
            ["Definition:", "b"],
            [
              " on-demand delivery of computing resources over the internet with pay-",
              "",
            ],
            [" as-you-go pricing.", ""],
          ],
          [
            ["Essential characteristics (NIST):", "b"],
            [" on-demand self-service, broad network access,", ""],
            [" resource pooling, rapid elasticity, measured service.", ""],
          ],
          [["Service models:", "b"]],
        ],
      },
      {
        t: "table",
        rows: [
          [
            [["Model", ""]],
            [["You manage", ""]],
            [["Provider manages", ""]],
            [["Example", ""]],
          ],
          [
            [["IaaS", ""]],
            [
              ["OS, apps,", ""],
              [" data", ""],
            ],
            [
              ["Servers, storage,", ""],
              [" network", ""],
            ],
            [["AWS EC2, Azure VMs", ""]],
          ],
          [
            [["PaaS", ""]],
            [["Apps, data", ""]],
            [
              ["Runtime, OS,", ""],
              [" infrastructure", ""],
            ],
            [
              ["Heroku, Google App Engine,", ""],
              [" Azure App Service", ""],
            ],
          ],
          [
            [["SaaS", ""]],
            [["Just use it", ""]],
            [["Everything", ""]],
            [["Gmail, Salesforce, Microsoft 365", ""]],
          ],
          [
            [
              ["FaaS /", ""],
              [" Serverless", ""],
            ],
            [
              ["Function", ""],
              [" code", ""],
            ],
            [["Everything else", ""]],
            [["AWS Lambda, Azure Functions", ""]],
          ],
        ],
      },
      {
        t: "ul",
        i: [
          [
            ["Deployment models:", "b"],
            [" public, private, hybrid, community, multi-cloud.", ""],
          ],
          [
            ["Virtualization:", "b"],
            [
              " hypervisors (Type 1 bare metal, Type 2 hosted), virtual machines.",
              "",
            ],
          ],
          [
            ["Containers:", "b"],
            [
              " Docker (image, container, Dockerfile, registry) vs VMs (containers share",
              "",
            ],
            [" the host kernel, are lighter and start faster). ", ""],
            ["Kubernetes:", "b"],
            [" pods, nodes, deployments,", ""],
            [" services, scaling, self-healing.", ""],
          ],
        ],
      },
    ],
  },
  {
    id: "p19-6-2-major-providers-and-core-services",
    title: "6.2 Major Providers and Core Services",
    group: "Block 6: Cloud Technology",
    blk: "6",
    items: [
      {
        t: "table",
        rows: [
          [[["Need", ""]], [["AWS", ""]], [["Azure", ""]], [["GCP", ""]]],
          [
            [["Virtual machines", ""]],
            [["EC2", ""]],
            [["Virtual Machines", ""]],
            [["Compute Engine", ""]],
          ],
          [
            [["Object storage", ""]],
            [["S3", ""]],
            [["Blob Storage", ""]],
            [["Cloud Storage", ""]],
          ],
          [
            [["Relational DB", ""]],
            [["RDS, Aurora", ""]],
            [["Azure SQL", ""]],
            [["Cloud SQL, Spanner", ""]],
          ],
          [
            [["NoSQL", ""]],
            [["DynamoDB", ""]],
            [["Cosmos DB", ""]],
            [["Firestore, Bigtable", ""]],
          ],
          [
            [["Data warehouse", ""]],
            [["Redshift", ""]],
            [["Synapse", ""]],
            [["BigQuery", ""]],
          ],
          [
            [["Serverless", ""]],
            [["Lambda", ""]],
            [["Functions", ""]],
            [["Cloud Functions", ""]],
          ],
          [
            [["Big data", ""]],
            [["EMR, Glue", ""]],
            [["HDInsight, Data Factory", ""]],
            [["Dataproc, Dataflow", ""]],
          ],
          [
            [["ML platform", ""]],
            [["SageMaker", ""]],
            [["Azure ML", ""]],
            [["Vertex AI", ""]],
          ],
        ],
      },
    ],
  },
  {
    id: "p20-6-3-cloud-for-data-science-and-ml",
    title: "6.3 Cloud for Data Science and ML",
    group: "Block 6: Cloud Technology",
    blk: "6",
    items: [
      {
        t: "ul",
        i: [
          [
            [
              "Storage tiers (hot, cool, archive), data lakes on object storage, managed notebooks,",
              "",
            ],
            [
              " GPU/TPU instances, distributed training, managed pipelines, model endpoints,",
              "",
            ],
            [" AutoML.", ""],
          ],
          [
            ["Cost control:", "b"],
            [
              " right-sizing, spot/preemptible instances, reserved capacity,",
              "",
            ],
            [
              " autoscaling, shutting down idle resources, budgets and alerts.",
              "",
            ],
          ],
        ],
      },
    ],
  },
  {
    id: "p21-6-4-scalability-reliability-and-securi",
    title: "6.4 Scalability, Reliability, and Security",
    group: "Block 6: Cloud Technology",
    blk: "6",
    items: [
      {
        t: "ul",
        i: [
          [
            ["Vertical vs horizontal scaling;", "b"],
            [" load balancers; auto-scaling groups; CDNs; availability", ""],
            [
              " zones and regions; high availability and disaster recovery (RPO, RTO).",
              "",
            ],
          ],
          [
            ["Security:", "b"],
            [
              " shared responsibility model, IAM (least privilege), encryption at rest and in",
              "",
            ],
            [
              " transit, VPC and security groups, key management, compliance (GDPR), monitoring",
              "",
            ],
            [" and audit logs.", ""],
          ],
          [
            ["Challenges:", "b"],
            [
              " vendor lock-in, latency, data privacy, downtime, hidden costs.",
              "",
            ],
          ],
          [
            ["DevOps link:", "b"],
            [
              " CI/CD, infrastructure as code (Terraform, CloudFormation), monitoring",
              "",
            ],
            [" (CloudWatch, Prometheus).", ""],
          ],
        ],
      },
      { t: "h", lv: 4, x: "Common exam questions, answered", pg: 43 },
      {
        t: "p",
        r: [
          ["EQ92.", "b"],
          [" IaaS vs PaaS vs SaaS with examples.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " IaaS rents virtual machines, storage, and networks; you manage the OS, runtime,",
            "",
          ],
          [
            " and apps (AWS EC2, Azure Virtual Machines). PaaS provides a managed platform to",
            "",
          ],
          [
            " deploy code without managing servers (Google App Engine, Azure App Service, Heroku).",
            "",
          ],
          [
            " SaaS delivers ready-to-use software through a browser (Gmail, Microsoft 365,",
            "",
          ],
          [
            " Salesforce). Control decreases and convenience increases from IaaS to SaaS.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ93.", "b"],
          [" Public vs private vs hybrid cloud.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Public cloud: shared infrastructure owned by a provider (AWS, Azure, GCP);",
            "",
          ],
          [
            " cheap, scalable, pay-as-you-go. Private cloud: infrastructure dedicated to one",
            "",
          ],
          [
            " organization, on-premises or hosted; more control and compliance, higher cost. Hybrid",
            "",
          ],
          [
            " cloud: both connected, for example sensitive data on-premises and burst capacity in the",
            "",
          ],
          [" public cloud.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ94.", "b"],
          [" Containers vs virtual machines.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " A VM includes a full guest operating system on a hypervisor: strong isolation but",
            "",
          ],
          [
            " heavy (gigabytes, slow start). A container packages the app and its dependencies and",
            "",
          ],
          [
            " shares the host kernel: lightweight (megabytes), starts in seconds, and is highly portable,",
            "",
          ],
          [
            " with somewhat weaker isolation. Kubernetes orchestrates containers at scale.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ95.", "b"],
          [" Benefits and risks of cloud.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Benefits: pay-as-you-go cost, elastic scaling, global reach, managed services,",
            "",
          ],
          [
            " fast provisioning, built-in redundancy. Risks: vendor lock-in, security misconfiguration,",
            "",
          ],
          [
            " data privacy and compliance, internet dependence and latency, outages, and unexpected",
            "",
          ],
          [
            " costs such as data transfer fees. Mitigate with least-privilege IAM, encryption, multi-zone",
            "",
          ],
          [" design, budgets, and open standards.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ96.", "b"],
          [" Serverless advantages and limits.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Advantages: no server management, automatic scaling to zero and up, pay only",
            "",
          ],
          [
            " for execution time, quick to deploy, good for event-driven and spiky workloads. Limits:",
            "",
          ],
          [
            " cold-start latency, execution time and memory limits, stateless functions, harder",
            "",
          ],
          [
            " debugging and local testing, vendor lock-in, and cost can exceed servers for constant",
            "",
          ],
          [" heavy load.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["EQ97.", "b"],
          [" Shared responsibility model.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " The provider secures the cloud itself (physical data centres, hardware, host",
            "",
          ],
          [
            " software, core network); the customer secures what they put in the cloud (data, identities",
            "",
          ],
          [
            " and access, configuration, applications, and in IaaS the guest OS). The customer's share",
            "",
          ],
          [
            " shrinks from IaaS to PaaS to SaaS but never disappears, since data and access are always",
            "",
          ],
          [" the customer's responsibility.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Practice:", "b"],
          [
            " deploy a small model as a Docker container, then try it on a free-tier cloud",
            "",
          ],
          [" service.", ""],
        ],
      },
    ],
  },
  {
    id: "p22-final-revision-plan",
    title: "Final Revision Plan",
    group: "Revision & Practice",
    blk: null,
    items: [
      { t: "h", lv: 2, x: "Subject-to-Block Map", pg: 44 },
      {
        t: "table",
        rows: [
          [[["Subject", ""]], [["Section", ""]]],
          [[["Fundamentals of Programming", ""]], [["1.1", ""]]],
          [[["Python Programming", ""]], [["1.2", ""]]],
          [[["Data Structures Using Python", ""]], [["1.3", ""]]],
          [[["Expert Python Programming", ""]], [["1.4", ""]]],
          [[["Structured Query Language", ""]], [["2.1", ""]]],
          [[["Unstructured Databases", ""]], [["2.2", ""]]],
          [[["Data Science Toolkits", ""]], [["2.3", ""]]],
          [[["Statistical Analytics", ""]], [["3.1", ""]]],
          [[["Insight Analytics", ""]], [["3.2", ""]]],
          [[["Business Intelligence", ""]], [["3.3", ""]]],
          [[["Machine Learning Models", ""]], [["4.1", ""]]],
          [[["Advance Machine Learning", ""]], [["4.2", ""]]],
          [[["ML Pipelines", ""]], [["4.3", ""]]],
          [
            [["Neural Network Architectures, Deep Learning", ""]],
            [["5.1", ""]],
          ],
          [[["Computer Vision", ""]], [["5.2", ""]]],
          [
            [
              ["Natural Language Processing, Natural Text", ""],
              [" Understanding", ""],
            ],
            [["5.3", ""]],
          ],
          [[["Time Series Analysis", ""]], [["5.4", ""]]],
          [[["Cloud Technology", ""]], [["Block 6", ""]]],
        ],
      },
      { t: "h", lv: 2, x: "8-Week Timetable", pg: 45 },
      {
        t: "table",
        rows: [
          [[["Week", ""]], [["Focus", ""]], [["Output", ""]]],
          [
            [["1", ""]],
            [["Block 1 (programming)", ""]],
            [
              ["Implement data structures; 15 coding", ""],
              [" problems", ""],
            ],
          ],
          [
            [["2", ""]],
            [["Block 2 (SQL, NoSQL, toolkits)", ""]],
            [["20+ SQL queries; MongoDB CRUD", ""]],
          ],
          [
            [["3", ""]],
            [["Block 3 (stats, analytics, BI)", ""]],
            [["Tests in Python; star schema sketch", ""]],
          ],
          [
            [["4", ""]],
            [["Block 4 part 1 (ML models)", ""]],
            [["Fit and compare all core models", ""]],
          ],
          [
            [["5", ""]],
            [
              ["Block 4 part 2 (advanced ML,", ""],
              [" pipelines)", ""],
            ],
            [["One end-to-end pipeline", ""]],
          ],
          [
            [["6", ""]],
            [["Block 5 part 1 (neural nets, CV)", ""]],
            [["MLP and CNN notebooks", ""]],
          ],
          [
            [["7", ""]],
            [["Block 5 part 2 (NLP, time series)", ""]],
            [["Sentiment model; ARIMA forecast", ""]],
          ],
          [
            [["8", ""]],
            [["Block 6 plus past papers", ""]],
            [["Full mock exams per subject", ""]],
          ],
        ],
      },
      { t: "h", lv: 2, x: "Exam-Day Strategy", pg: 46 },
      {
        t: "p",
        r: [
          ["1. ", ""],
          ["Last two weeks:", "b"],
          [" solve past papers for every subject under timed conditions.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["2. ", ""],
          ["Make one-page formula sheets", "b"],
          [" for statistics, ML metrics, and complexity.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["3. ", ""],
          ["Memorise diagrams", "b"],
          [" you can redraw quickly: CNN, LSTM cell, Transformer, star", ""],
        ],
      },
      { t: "p", r: [["schema, ML pipeline, cloud service stack.", ""]] },
      {
        t: "p",
        r: [
          ["4. ", ""],
          ["Write answers in structure:", "b"],
          [" definition, diagram or formula, working, example,", ""],
        ],
      },
      { t: "p", r: [["advantages and limitations.", ""]] },
      {
        t: "p",
        r: [
          ["5. ", ""],
          ["For coding questions,", "b"],
          [" write clean pseudocode first, then the code; state time", ""],
        ],
      },
      { t: "p", r: [["complexity.", ""]] },
      {
        t: "p",
        r: [
          ["6. ", ""],
          ["For comparison questions,", "b"],
          [" use a table with 4-5 rows.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["7. ", ""],
          ["Mark your weak areas", "b"],
          [" after each mock paper and revisit them first.", ""],
        ],
      },
      { t: "h", lv: 2, x: "Quick Self-Test (answer without notes)", pg: 46 },
      {
        t: "p",
        r: [
          ["ST1.", "b"],
          [
            " Explain the difference between bagging and boosting in two sentences.",
            "",
          ],
          [" ", ""],
          ["Answer:", "b"],
          [
            " Bagging trains many models independently on bootstrap samples and averages",
            "",
          ],
          [
            " them to reduce variance. Boosting trains models one after another, each focusing on the",
            "",
          ],
          [" previous models' mistakes, to reduce bias.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["ST2.", "b"],
          [" Write a SQL query for the second-highest salary.", ""],
          [" ", ""],
          ["Answer:", "b"],
          [" ", ""],
          [
            "SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees);",
            "c",
          ],
          [" (or filter ", ""],
          ["DENSE_RANK() OVER (ORDER BY salary DESC) = 2", "c"],
          [").", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["ST3.", "b"],
          [" State the CLT and why it matters.", ""],
          [" ", ""],
          ["Answer:", "b"],
          [
            " The distribution of the sample mean approaches a normal distribution with",
            "",
          ],
          [
            " standard error σ/√n as n grows, regardless of the population's shape. It matters because it",
            "",
          ],
          [
            " lets us build confidence intervals and run t and z tests on means even when the data is not",
            "",
          ],
          [" normal.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["ST4.", "b"],
          [" Draw an LSTM cell and name its three gates.", ""],
          [" ", ""],
          ["Answer:", "b"],
          [" The gates are the forget gate, input gate, and output gate.", ""],
        ],
      },
      {
        t: "code",
        x: " c(t-1) ──× f ──+──────────→ c(t) ──tanh──× o ──→ h(t)\n              ↑\n           i × c̃\n inputs: h(t-1) and x(t) feed f, i, c̃ (candidate), and o",
      },
      {
        t: "p",
        r: [
          [
            "Forget decides what memory to erase, input decides what new information to store, and",
            "",
          ],
          [" output decides what part of the memory to reveal as h(t).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["ST5.", "b"],
          [" Why can't you shuffle a time series before splitting?", ""],
          [" ", ""],
          ["Answer:", "b"],
          [
            " Shuffling destroys the time order and puts future observations in the training",
            "",
          ],
          [
            " set, which leaks information and ignores autocorrelation. Split chronologically or use walk-",
            "",
          ],
          [" forward validation.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["ST6.", "b"],
          [" Name the three cloud service models with one example each.", ""],
          [" ", ""],
          ["Answer:", "b"],
          [
            " IaaS: AWS EC2. PaaS: Google App Engine (or Azure App Service). SaaS: Gmail (or",
            "",
          ],
          [" Salesforce).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["ST7.", "b"],
          [" Define data leakage and give one example.", ""],
          [" ", ""],
          ["Answer:", "b"],
          [
            " Leakage is when information unavailable at prediction time (test data or the",
            "",
          ],
          [
            " future) influences training and inflates performance. Example: fitting a scaler on the",
            "",
          ],
          [" whole dataset before splitting into train and test.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["ST8.", "b"],
          [" Compute precision and recall from a 2×2 confusion matrix.", ""],
          [" ", ""],
          ["Answer:", "b"],
          [
            " With TP = 40, FP = 10, FN = 20, TN = 30: precision = TP/(TP + FP) = 40/50 = 0.80;",
            "",
          ],
          [" recall = TP/(TP + FN) = 40/60 ≈ 0.67.", ""],
        ],
      },
    ],
  },
  {
    id: "p23-block-1-programming-core-q1-q20",
    title: "Block 1: Programming Core (Q1-Q20)",
    group: "Question Bank (Q1-Q126)",
    blk: "1",
    items: [
      {
        t: "p",
        r: [
          [
            "Cover the answer, try each question in writing, then check. Questions are numbered",
            "",
          ],
          [
            " continuously and follow the block order of this guide. Mark any you miss and revisit that",
            "",
          ],
          [" section.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q1.", "b"],
          [" Compare recursion and iteration.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Recursion calls itself with a base case and uses the call stack (risk of stack",
            "",
          ],
          [
            " overflow and repeated work); iteration uses loops with constant stack use and is usually",
            "",
          ],
          [" faster.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q2.", "b"],
          [" What is the LEGB rule?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Python looks up names in order: Local, Enclosing, Global, Built-in.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q3.", "b"],
          [" Give examples of mutable and immutable types.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Mutable: list, dict, set. Immutable: int, float, str, tuple, frozenset.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q4.", "b"],
          [" What does ", ""],
          ["a=[1,2,3]; b=a; b.append(4); print(a)", "c"],
          [" print?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" ", ""],
          ["[1, 2, 3, 4]", "c"],
          [", because both names refer to the same list object.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q5.", "b"],
          [" Shallow copy vs deep copy?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " A shallow copy duplicates only the outer container (inner objects are shared);",
            "",
          ],
          [" ", ""],
          ["copy.deepcopy", "c"],
          [" duplicates everything recursively.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q6.", "b"],
          [" ", ""],
          ["loc", "c"],
          [" vs ", ""],
          ["iloc", "c"],
          [" in Pandas?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" ", ""],
          ["loc", "c"],
          [" is label-based with an inclusive end; ", ""],
          ["iloc", "c"],
          [" is integer-position-based with an", ""],
          [" exclusive end.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q7.", "b"],
          [
            " Write a comprehension for the squares of even numbers from 0 to 20.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" ", ""],
          ["[x**2 for x in range(0, 21) if x % 2 == 0]", "c"],
        ],
      },
      {
        t: "p",
        r: [
          ["Q8.", "b"],
          [" ", ""],
          ["is", "c"],
          [" vs ", ""],
          ["==", "c"],
          ["?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" ", ""],
          ["==", "c"],
          [" compares values; ", ""],
          ["is", "c"],
          [" compares object identity (same object in memory).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q9.", "b"],
          [" Stack vs queue?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Stack is LIFO (push/pop at one end); queue is FIFO (enqueue at rear, dequeue at",
            "",
          ],
          [" front).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q10.", "b"],
          [" What does an inorder traversal of a BST produce?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" The keys in sorted ascending order.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q11.", "b"],
          [
            " A tree has root 10, left child 5, right child 15. Give inorder, preorder, postorder.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" Inorder 5, 10, 15; preorder 10, 5, 15; postorder 5, 15, 10.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q12.", "b"],
          [
            " Why does binary search need sorted data, and what is its complexity?",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " It discards half the range each step by comparing with the middle element,",
            "",
          ],
          [" which only works on ordered data; O(log n).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q13.", "b"],
          [" What is a hash collision and how can it be resolved?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Two keys map to the same index. Resolve by chaining (linked list per bucket) or",
            "",
          ],
          [" open addressing (linear/quadratic probing, double hashing).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q14.", "b"],
          [" Array vs linked list?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Array: O(1) random access, costly insertion in the middle, contiguous memory.",
            "",
          ],
          [
            " Linked list: O(1) insertion at a known node, O(n) access, extra pointer memory.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q15.", "b"],
          [" BFS vs DFS?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " BFS uses a queue and finds shortest paths in unweighted graphs; DFS uses a",
            "",
          ],
          [
            " stack or recursion and suits cycle detection, topological sort, and path exploration.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q16.", "b"],
          [" Worst case of quicksort and how to avoid it?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " O(n²) when pivots are consistently the smallest or largest element; use a random",
            "",
          ],
          [" or median-of-three pivot.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q17.", "b"],
          [" What is a generator and why use it?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" A function that uses ", ""],
          ["yield", "c"],
          [" to produce values lazily, one at a time, saving", ""],
          [" memory for large or infinite sequences.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q18.", "b"],
          [" What is a decorator?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " A function that takes a function and returns an enhanced version, applied with",
            "",
          ],
          [" ", ""],
          ["@name", "c"],
          ["; used for logging, timing, caching, and access control.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q19.", "b"],
          [" What is the GIL and what does it mean for performance?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " A lock allowing only one thread to execute Python bytecode at a time. Threads",
            "",
          ],
          [
            " do not speed up CPU-bound work (use multiprocessing) but work fine for I/O-bound",
            "",
          ],
          [" tasks.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q20.", "b"],
          [" ", ""],
          ["@staticmethod", "c"],
          [" vs ", ""],
          ["@classmethod", "c"],
          ["?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " A static method gets no automatic first argument; a class method receives the",
            "",
          ],
          [" class (", ""],
          ["cls", "c"],
          [") and is often used for alternative constructors.", ""],
        ],
      },
    ],
  },
  {
    id: "p24-block-2-databases-and-toolkits-q21-q40",
    title: "Block 2: Databases and Toolkits (Q21-Q40)",
    group: "Question Bank (Q1-Q126)",
    blk: "2",
    items: [
      {
        t: "p",
        r: [
          ["Q21.", "b"],
          [" ", ""],
          ["WHERE", "c"],
          [" vs ", ""],
          ["HAVING", "c"],
          ["?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" ", ""],
          ["WHERE", "c"],
          [" filters rows before grouping; ", ""],
          ["HAVING", "c"],
          [" filters groups after aggregation.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q22.", "b"],
          [" ", ""],
          ["DELETE", "c"],
          [" vs ", ""],
          ["TRUNCATE", "c"],
          [" vs ", ""],
          ["DROP", "c"],
          ["?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" ", ""],
          ["DELETE", "c"],
          [
            " removes selected rows (can use WHERE, is logged and rollback-able);",
            "",
          ],
          [" ", ""],
          ["TRUNCATE", "c"],
          [" removes all rows quickly while keeping the table; ", ""],
          ["DROP", "c"],
          [" removes the table", ""],
          [" itself.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q23.", "b"],
          [" ", ""],
          ["INNER JOIN", "c"],
          [" vs ", ""],
          ["LEFT JOIN", "c"],
          ["?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " INNER returns only matching rows; LEFT returns all left rows, with NULLs where",
            "",
          ],
          [" the right side has no match.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q24.", "b"],
          [" ", ""],
          ["UNION", "c"],
          [" vs ", ""],
          ["UNION ALL", "c"],
          ["?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" ", ""],
          ["UNION", "c"],
          [" removes duplicates (slower); ", ""],
          ["UNION ALL", "c"],
          [" keeps them.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q25.", "b"],
          [" Write a query for the second-highest salary.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" ", ""],
          [
            "SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees);",
            "c",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q26.", "b"],
          [" Find duplicate emails in a ", ""],
          ["users", "c"],
          [" table.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" ", ""],
          [
            "SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1;",
            "c",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q27.", "b"],
          [" ", ""],
          ["RANK", "c"],
          [" vs ", ""],
          ["DENSE_RANK", "c"],
          [" vs ", ""],
          ["ROW_NUMBER", "c"],
          ["?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " With ties: RANK leaves gaps (1,1,3), DENSE_RANK does not (1,1,2),",
            "",
          ],
          [" ROW_NUMBER gives unique numbers (1,2,3).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q28.", "b"],
          [" What is a CTE and why use it?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" A named temporary result set defined with ", ""],
          ["WITH", "c"],
          ["; improves readability, allows", ""],
          [" reuse in a query, and supports recursion.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q29.", "b"],
          [" Find customers who have placed no orders.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" ", ""],
          [
            "SELECT c.* FROM customers c LEFT JOIN orders o ON c.id = o.customer_id WHERE o.id IS NULL;",
            "c",
          ],
          [" (or use ", ""],
          ["NOT EXISTS", "c"],
          [").", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q30.", "b"],
          [" Write a running total of ", ""],
          ["amount", "c"],
          [" by date.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" ", ""],
          ["SUM(amount) OVER (ORDER BY order_date)", "c"],
        ],
      },
      {
        t: "p",
        r: [
          ["Q31.", "b"],
          [" Define 1NF, 2NF, 3NF.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " 1NF: atomic values, no repeating groups. 2NF: 1NF plus no partial dependency on",
            "",
          ],
          [
            " part of a composite key. 3NF: 2NF plus no transitive dependency between non-key",
            "",
          ],
          [" attributes.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q32.", "b"],
          [" What does ACID stand for?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Atomicity (all or nothing), Consistency (valid state to valid state), Isolation",
            "",
          ],
          [
            " (concurrent transactions do not interfere), Durability (committed data survives failures).",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q33.", "b"],
          [" What is an index and what is its trade-off?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " A data structure (usually a B-tree) that speeds up lookups; it uses extra storage",
            "",
          ],
          [" and slows inserts, updates, and deletes.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q34.", "b"],
          [" Primary key vs foreign key vs unique key?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Primary key uniquely identifies a row (no NULLs, one per table); foreign key",
            "",
          ],
          [
            " references a primary key in another table; unique key enforces uniqueness (may allow one",
            "",
          ],
          [" NULL, several per table).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q35.", "b"],
          [" State the CAP theorem.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " A distributed data store can guarantee at most two of Consistency, Availability,",
            "",
          ],
          [
            " and Partition tolerance; since partitions happen, the real trade-off is consistency vs",
            "",
          ],
          [" availability.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q36.", "b"],
          [" When should you choose NoSQL over SQL?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " For flexible or evolving schemas, huge scale with horizontal sharding, high write",
            "",
          ],
          [
            " throughput, or document, graph, and key-value access patterns; choose SQL for complex",
            "",
          ],
          [" joins and strict transactional integrity.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q37.", "b"],
          [" Embedding vs referencing in MongoDB?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Embedding nests related data in one document (fast reads, risk of duplication",
            "",
          ],
          [" and size limits); referencing stores IDs and joins via ", ""],
          ["$lookup", "c"],
          [" (less duplication, more", ""],
          [" queries).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q38.", "b"],
          [" Name four NoSQL types with one example each.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Document (MongoDB), key-value (Redis), column-family (Cassandra), graph",
            "",
          ],
          [" (Neo4j).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q39.", "b"],
          [" Hadoop vs Spark?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Hadoop MapReduce writes intermediate results to disk (batch, slower); Spark",
            "",
          ],
          [
            " processes in memory with DAG execution and supports streaming, SQL, and ML, usually",
            "",
          ],
          [" much faster.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q40.", "b"],
          [" Why use Git branches?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " To isolate features or fixes, work in parallel without breaking the main line, and",
            "",
          ],
          [" merge through reviewed pull requests.", ""],
        ],
      },
    ],
  },
  {
    id: "p25-block-3-statistics-and-analytics-q41-q",
    title: "Block 3: Statistics and Analytics (Q41-Q60)",
    group: "Question Bank (Q1-Q126)",
    blk: "3",
    items: [
      {
        t: "p",
        r: [
          ["Q41.", "b"],
          [" State the Central Limit Theorem.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " For large n, the distribution of sample means is approximately normal with mean",
            "",
          ],
          [
            " μ and standard error σ/√n, regardless of the population's shape.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q42.", "b"],
          [" What is a p-value?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " The probability of getting results at least as extreme as observed, assuming the",
            "",
          ],
          [
            " null hypothesis is true. It is not the probability that the null is true.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q43.", "b"],
          [" Type I vs Type II error?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Type I: rejecting a true null (false positive, probability α). Type II: failing to reject a",
            "",
          ],
          [" false null (false negative, probability β). Power = 1 - β.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q44.", "b"],
          [" Which test compares the means of three or more groups?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " One-way ANOVA (F-test); follow with a post-hoc test such as Tukey's.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q45.", "b"],
          [
            " Which test checks association between two categorical variables?",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" Chi-square test of independence.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q46.", "b"],
          [
            " Disease prevalence is 1%, test sensitivity 95%, false-positive rate 5%. What is",
            "",
          ],
          [" P(disease | positive)?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " 0.95×0.01 / (0.95×0.01 + 0.05×0.99) = 0.0095 / 0.059 ≈ 16.1%.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q47.", "b"],
          [" How should you interpret a 95% confidence interval?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " If the sampling procedure were repeated many times, about 95% of the intervals",
            "",
          ],
          [
            " built would contain the true parameter. It is not a 95% probability for this one interval.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q48.", "b"],
          [" Mean or median for skewed data?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" Median, because it is robust to outliers and skew.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q49.", "b"],
          [" List the assumptions of linear regression.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Linearity, independence of errors, normality of residuals, equal variance",
            "",
          ],
          [" (homoscedasticity), and no severe multicollinearity.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q50.", "b"],
          [" Why does correlation not imply causation?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Association may come from confounders, reverse causation, or chance; only",
            "",
          ],
          [
            " controlled experiments or causal methods support causal claims.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q51.", "b"],
          [" Compute the z-score for x = 70 when μ = 60 and σ = 5.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" z = (70 - 60) / 5 = 2.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q52.", "b"],
          [" State the IQR outlier rule.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " A point is an outlier if it is below Q1 - 1.5×IQR or above Q3 + 1.5×IQR.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q53.", "b"],
          [" Name ways to handle missing values.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Drop rows or columns, impute with mean/median/mode, use model-based or",
            "",
          ],
          [
            " KNN imputation, forward-fill for time series, and add a missing-indicator feature.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q54.", "b"],
          [" What are the four types of analytics?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Descriptive (what happened), diagnostic (why), predictive (what will happen),",
            "",
          ],
          [" prescriptive (what to do).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q55.", "b"],
          [" Outline the steps of an A/B test.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Define metric and hypothesis → compute sample size → randomly assign users →",
            "",
          ],
          [
            " run for a fixed duration → test significance → check practical impact and pitfalls (peeking,",
            "",
          ],
          [" multiple testing) → decide.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q56.", "b"],
          [" Define support, confidence, and lift.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Support = P(A and B); confidence = P(B | A); lift = confidence / P(B). Lift above 1",
            "",
          ],
          [" means a positive association.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q57.", "b"],
          [" OLTP vs OLAP?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " OLTP handles many short transactions on current, normalized data; OLAP",
            "",
          ],
          [
            " handles complex analytical queries on historical, denormalized data.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q58.", "b"],
          [" Star vs snowflake schema?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Star has denormalized dimensions (fewer joins, faster, more redundancy);",
            "",
          ],
          [
            " snowflake normalizes dimensions into sub-tables (less redundancy, more joins).",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q59.", "b"],
          [" Fact vs dimension table?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Facts hold numeric measures of events plus foreign keys (e.g. sales amount);",
            "",
          ],
          [
            " dimensions hold descriptive attributes (e.g. product, date, customer).",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q60.", "b"],
          [" ETL vs ELT?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " ETL transforms data before loading into the warehouse; ELT loads raw data first",
            "",
          ],
          [
            " and transforms inside the warehouse, common with scalable cloud platforms.",
            "",
          ],
        ],
      },
    ],
  },
  {
    id: "p26-block-4-machine-learning-advanced-ml-a",
    title: "Block 4: Machine Learning, Advanced ML and Pipelines (Q61- Q82)",
    group: "Question Bank (Q1-Q126)",
    blk: "4",
    items: [
      {
        t: "p",
        r: [
          ["Q61.", "b"],
          [" Overfitting vs underfitting, and how to fix each?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Overfitting: low training error, high test error (high variance); fix with more data,",
            "",
          ],
          [
            " regularization, pruning, dropout, simpler model. Underfitting: high error everywhere (high",
            "",
          ],
          [
            " bias); fix with a more complex model, better features, less regularization.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q62.", "b"],
          [" Explain the bias-variance trade-off.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Expected error = bias² + variance + noise. Simple models have high bias and low",
            "",
          ],
          [
            " variance; complex models have low bias and high variance. The goal is the sweet spot with",
            "",
          ],
          [" the lowest total error.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q63.", "b"],
          [" What is k-fold cross-validation for?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " It gives a more reliable performance estimate by training and validating on k",
            "",
          ],
          [
            " different splits, and the scores are averaged; it also supports tuning.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q64.", "b"],
          [
            " Why do KNN and SVM need feature scaling but decision trees do not?",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " KNN and SVM depend on distances or margins, so large-scale features",
            "",
          ],
          [
            " dominate; trees split on thresholds per feature, which are unaffected by scaling.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q65.", "b"],
          [" What is the entropy of a node with a 50/50 class split?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" 1 bit (maximum impurity for two classes).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q66.", "b"],
          [" What is the Gini impurity of a 50/50 node?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" 1 - (0.5² + 0.5²) = 0.5.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q67.", "b"],
          [" Describe the k-means algorithm.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Choose k and initial centroids → assign each point to the nearest centroid →",
            "",
          ],
          [
            " recompute centroids as cluster means → repeat until assignments stop changing.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q68.", "b"],
          [" How do you choose k in k-means?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Elbow method (inertia vs k), silhouette score, gap statistic, or domain knowledge.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q69.", "b"],
          [" Logistic vs linear regression?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Linear regression predicts a continuous value; logistic regression applies a",
            "",
          ],
          [
            " sigmoid to a linear score to predict class probability and is trained with log-loss.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q70.", "b"],
          [' What is the "naive" assumption in Naive Bayes?', ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Features are conditionally independent given the class, which makes the",
            "",
          ],
          [" likelihood a simple product.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q71.", "b"],
          [" What is the kernel trick in SVM?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " It computes inner products in a higher-dimensional space through a kernel",
            "",
          ],
          [
            " function (RBF, polynomial) without explicitly transforming the data, allowing non-linear",
            "",
          ],
          [" boundaries.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q72.", "b"],
          [" What does PCA do?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " It finds orthogonal directions (principal components) of maximum variance via",
            "",
          ],
          [
            " eigenvectors of the covariance matrix and projects data onto the top ones, reducing",
            "",
          ],
          [" dimensionality.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q73.", "b"],
          [" Bagging vs boosting?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Bagging trains models in parallel on bootstrap samples and averages them",
            "",
          ],
          [
            " (reduces variance). Boosting trains models sequentially, each focusing on previous errors",
            "",
          ],
          [" (reduces bias, can overfit noisy data).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q74.", "b"],
          [" How does a random forest improve on a single decision tree?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " It averages many de-correlated trees built on bootstrap samples and random",
            "",
          ],
          [" feature subsets, which greatly lowers variance.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q75.", "b"],
          [" L1 vs L2 regularization?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " L1 (Lasso) adds λΣ|w| and can zero out weights (feature selection); L2 (Ridge)",
            "",
          ],
          [" adds λΣw² and shrinks weights smoothly without zeroing them.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q76.", "b"],
          [
            " A confusion matrix has TP = 40, FP = 10, FN = 20, TN = 30. Compute accuracy,",
            "",
          ],
          [" precision, recall, F1.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Accuracy 70/100 = 0.70; precision 40/50 = 0.80; recall 40/60 ≈ 0.667; F1 ≈ 0.727.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q77.", "b"],
          [" When is recall more important than precision?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " When missing a positive is costly, e.g. cancer screening or fraud detection.",
            "",
          ],
          [
            " Precision matters more when false alarms are costly, e.g. spam filtering of important mail.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q78.", "b"],
          [" How do you handle imbalanced classes?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Resample (SMOTE, undersampling), use class weights, choose F1/PR-AUC rather",
            "",
          ],
          [
            " than accuracy, tune the decision threshold, and use stratified splits.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q79.", "b"],
          [" ROC-AUC vs PR-AUC?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " ROC-AUC measures ranking ability across thresholds and can look optimistic on",
            "",
          ],
          [
            " heavily imbalanced data; PR-AUC focuses on the positive class and is more informative",
            "",
          ],
          [" there.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q80.", "b"],
          [" Define data leakage with an example.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Information unavailable at prediction time influences training, e.g. fitting a scaler",
            "",
          ],
          [
            " on the full dataset before splitting, or using a feature derived from the target. It inflates",
            "",
          ],
          [" validation scores.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q81.", "b"],
          [" Data drift vs concept drift?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Data drift: input distribution changes. Concept drift: the relationship between",
            "",
          ],
          [
            " inputs and target changes. Both degrade models and call for monitoring and retraining.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q82.", "b"],
          [" Why use a Scikit-learn Pipeline?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " It chains preprocessing and modelling so transformers are fit only on training",
            "",
          ],
          [
            " folds (preventing leakage), keeps code reproducible, and allows tuning the whole",
            "",
          ],
          [" workflow with GridSearchCV.", ""],
        ],
      },
    ],
  },
  {
    id: "p27-block-5-deep-learning-vision-nlp-and-t",
    title: "Block 5: Deep Learning, Vision, NLP and Time Series (Q83-Q114)",
    group: "Question Bank (Q1-Q126)",
    blk: "5",
    items: [
      {
        t: "p",
        r: [
          ["Q83.", "b"],
          [" Why can a single perceptron not solve XOR?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " XOR is not linearly separable and a single perceptron draws one linear boundary;",
            "",
          ],
          [" a hidden layer is needed.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q84.", "b"],
          [" What is the role of activation functions?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " They add non-linearity so networks can model complex functions; without them,",
            "",
          ],
          [" stacked layers collapse into one linear transformation.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q85.", "b"],
          [
            " What is the vanishing gradient problem and how is it reduced?",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Gradients shrink as they propagate back through many layers (e.g. with",
            "",
          ],
          [
            " sigmoid/tanh), so early layers barely learn. Use ReLU, He/Xavier initialization, batch norm,",
            "",
          ],
          [" residual connections, and LSTM/GRU for sequences.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q86.", "b"],
          [" Explain backpropagation briefly.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " After a forward pass computes the loss, the chain rule propagates gradients",
            "",
          ],
          [
            " from the output back to each weight, and an optimizer updates the weights to reduce the",
            "",
          ],
          [" loss.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q87.", "b"],
          [" Advantages of ReLU and the dying-ReLU issue?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Cheap, non-saturating for x>0, sparse activations. Neurons stuck with negative",
            "",
          ],
          [
            " inputs output zero and stop learning; Leaky ReLU or ELU help.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q88.", "b"],
          [" Where do you use softmax vs sigmoid in the output layer?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Sigmoid for binary (or multi-label) outputs; softmax for mutually exclusive multi-",
            "",
          ],
          [" class outputs.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q89.", "b"],
          [" How does dropout work?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " It randomly deactivates a fraction of neurons during training, preventing co-",
            "",
          ],
          [
            " adaptation and reducing overfitting; it is turned off at inference.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q90.", "b"],
          [" What does batch normalization do?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " It normalizes layer inputs per mini-batch (then scales and shifts), stabilizing and",
            "",
          ],
          [" speeding up training and allowing higher learning rates.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q91.", "b"],
          [" Adam vs plain SGD?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " SGD uses one global learning rate; Adam combines momentum with per-",
            "",
          ],
          [
            " parameter adaptive learning rates, converging quickly with little tuning, though SGD with",
            "",
          ],
          [" momentum can generalize better in some tasks.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q92.", "b"],
          [" Name the LSTM gates and their roles.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Forget gate (what to discard from the cell state), input gate (what new",
            "",
          ],
          [
            " information to store), output gate (what to reveal as the hidden state).",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q93.", "b"],
          [" Why prefer LSTM over a vanilla RNN?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " The gated cell state preserves information over long ranges and eases vanishing",
            "",
          ],
          [" gradients, so it captures long-term dependencies.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q94.", "b"],
          [" Write the self-attention formula and explain Q, K, V.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Attention(Q,K,V) = softmax(QKᵀ/√dₖ)V. Queries ask, keys are matched against,",
            "",
          ],
          [
            " and values are the content mixed according to the attention weights.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q95.", "b"],
          [" Why did Transformers replace RNNs for many NLP tasks?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " They process tokens in parallel (faster training on GPUs), model long-range",
            "",
          ],
          [
            " dependencies directly through attention, and scale well with data and parameters.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q96.", "b"],
          [
            " A 32×32 image goes through a 5×5 convolution with stride 1 and no padding. What is",
            "",
          ],
          [" the output size?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" (32 - 5 + 0)/1 + 1 = 28, so 28×28.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q97.", "b"],
          [
            " How many parameters in a conv layer with sixteen 3×3 filters on a 3-channel input",
            "",
          ],
          [" (with biases)?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" (3×3×3 + 1) × 16 = 448.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q98.", "b"],
          [" What is the purpose of pooling?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Down-samples feature maps, reducing computation and parameters, and adds",
            "",
          ],
          [" small translation invariance.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q99.", "b"],
          [" How do ResNet skip connections help?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " They add the input to a block's output, giving gradients a direct path, which",
            "",
          ],
          [" allows very deep networks to train without degradation.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q100.", "b"],
          [" Outline transfer learning steps.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Load a pretrained model → replace the final classifier head → freeze early layers",
            "",
          ],
          [
            " → train the head → optionally unfreeze later layers and fine-tune at a low learning rate.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q101.", "b"],
          [" YOLO vs Faster R-CNN?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " YOLO is a one-stage detector predicting boxes and classes in one pass (very",
            "",
          ],
          [
            " fast, real-time); Faster R-CNN is two-stage (region proposals then classification),",
            "",
          ],
          [" typically more accurate on small objects but slower.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q102.", "b"],
          [
            " Define IoU and compute it if the intersection area is 50 and the union is 150.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" IoU = intersection / union = 50/150 ≈ 0.33.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q103.", "b"],
          [" Semantic vs instance segmentation?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Semantic labels every pixel by class only; instance segmentation also separates",
            "",
          ],
          [" individual objects of the same class.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q104.", "b"],
          [" Stemming vs lemmatization?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            ' Stemming crudely cuts suffixes ("studies" → "studi"); lemmatization uses',
            "",
          ],
          [
            ' vocabulary and POS to return the dictionary form ("studies" → "study"), which is slower',
            "",
          ],
          [" but more accurate.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q105.", "b"],
          [" Explain the intuition behind TF-IDF.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " A term scores high if it is frequent in a document (TF) but rare across the corpus",
            "",
          ],
          [
            " (IDF = log(N/DF)), so it highlights distinguishing words and down-weights common ones.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q106.", "b"],
          [" Word2Vec vs BERT embeddings?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Word2Vec gives one fixed vector per word; BERT gives context-dependent",
            "",
          ],
          [
            ' vectors, so "bank" differs in "river bank" and "bank account".',
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q107.", "b"],
          [" BERT vs GPT?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " BERT is a bidirectional encoder trained with masked language modelling, strong",
            "",
          ],
          [
            " for understanding tasks; GPT is an autoregressive decoder trained to predict the next",
            "",
          ],
          [" token, strong for generation.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q108.", "b"],
          [" Which metrics evaluate translation and summarization?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " BLEU for translation (n-gram precision) and ROUGE for summarization (n-gram",
            "",
          ],
          [" recall); perplexity evaluates language models.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q109.", "b"],
          [" Define stationarity and name two tests.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " A series with constant mean, variance, and autocovariance over time. ADF (null:",
            "",
          ],
          [
            " unit root/non-stationary) and KPSS (null: stationary). Fix with differencing or transforms.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q110.", "b"],
          [" What do ACF/PACF patterns indicate for an AR(2) process?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " The PACF cuts off after lag 2 while the ACF decays gradually.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q111.", "b"],
          [" What does ARIMA(2,1,1) mean?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Two autoregressive terms, one round of differencing, and one moving-average",
            "",
          ],
          [" term.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q112.", "b"],
          [" Why must time-series splits respect time order?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Random shuffling lets the model train on the future to predict the past (leakage)",
            "",
          ],
          [
            " and breaks temporal dependence; use walk-forward or time-based splits.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q113.", "b"],
          [" What are the components of Holt-Winters?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Level, trend, and seasonality, each with its own smoothing parameter (α, β, γ);",
            "",
          ],
          [" additive or multiplicative seasonality.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q114.", "b"],
          [" What is a weakness of MAPE?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " It is undefined or explodes when actual values are zero or near zero, and it",
            "",
          ],
          [
            " penalizes over-forecasts and under-forecasts asymmetrically; consider sMAPE or MASE.",
            "",
          ],
        ],
      },
    ],
  },
  {
    id: "p28-block-6-cloud-technology-q115-q126",
    title: "Block 6: Cloud Technology (Q115-Q126)",
    group: "Question Bank (Q1-Q126)",
    blk: "6",
    items: [
      {
        t: "p",
        r: [
          ["Q115.", "b"],
          [" Differentiate IaaS, PaaS, and SaaS with examples.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " IaaS rents infrastructure (AWS EC2); PaaS gives a platform to deploy code",
            "",
          ],
          [
            " without managing servers (Google App Engine); SaaS delivers finished software (Gmail,",
            "",
          ],
          [" Salesforce).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q116.", "b"],
          [" Public vs private vs hybrid cloud?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Public: shared infrastructure from a provider. Private: dedicated to one",
            "",
          ],
          [
            " organization. Hybrid: a mix connected together, e.g. sensitive data on-premises plus burst",
            "",
          ],
          [" capacity in public cloud.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q117.", "b"],
          [" Containers vs virtual machines?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " VMs include a full guest OS on a hypervisor (heavier, strong isolation);",
            "",
          ],
          [
            " containers share the host kernel (lightweight, fast start, portable).",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q118.", "b"],
          [" What does Kubernetes do?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " It orchestrates containers: scheduling, scaling, load balancing, self-healing, and",
            "",
          ],
          [" rolling updates across a cluster.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q119.", "b"],
          [" Pros and cons of serverless?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Pros: no server management, automatic scaling, pay per execution. Cons: cold",
            "",
          ],
          [
            " starts, execution time limits, vendor lock-in, harder debugging and state handling.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q120.", "b"],
          [" Explain the shared responsibility model.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " The provider secures the cloud itself (hardware, facilities, core services); the",
            "",
          ],
          [
            " customer secures what they put in it (data, identities, configurations, application code).",
            "",
          ],
          [" The split shifts with IaaS, PaaS, SaaS.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q121.", "b"],
          [" Vertical vs horizontal scaling?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Vertical adds resources to one machine (limited, may need downtime); horizontal",
            "",
          ],
          [
            " adds more machines behind a load balancer (more resilient and scalable).",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q122.", "b"],
          [" Scalability vs elasticity?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Scalability is the ability to handle growth; elasticity is automatically scaling out",
            "",
          ],
          [" and back in with demand.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q123.", "b"],
          [" When would you use object storage such as S3?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " For unstructured data like images, logs, backups, and data lakes: cheap, highly",
            "",
          ],
          [
            " durable, scalable, accessed via API rather than as a file system.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q124.", "b"],
          [" What is the principle of least privilege in IAM?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Grant each user or service only the permissions needed for its task, reducing the",
            "",
          ],
          [" damage from mistakes or compromised credentials.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q125.", "b"],
          [" RPO vs RTO?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Recovery Point Objective is the maximum acceptable data loss measured in time;",
            "",
          ],
          [
            " Recovery Time Objective is the maximum acceptable downtime before service is",
            "",
          ],
          [" restored.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q126.", "b"],
          [" How can vendor lock-in be reduced?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Use open standards and containers, abstract with infrastructure-as-code",
            "",
          ],
          [
            " (Terraform), prefer portable services and open formats, and consider a multi-cloud design",
            "",
          ],
          [" where justified.", ""],
        ],
      },
    ],
  },
  {
    id: "p29-scoring-your-question-bank-attempt",
    title: "Scoring Your Question Bank Attempt",
    group: "Question Bank (Q1-Q126)",
    blk: null,
    items: [
      {
        t: "table",
        rows: [
          [[["Score", ""]], [["What to do", ""]]],
          [[["100+ correct", ""]], [["Move to timed past papers", ""]]],
          [
            [["75-99 correct", ""]],
            [
              ["Revisit the blocks where you missed most", ""],
              [" questions", ""],
            ],
          ],
          [
            [["Below 75", ""]],
            [
              ["Re-read each block once, then retry the missed", ""],
              [" questions after two days", ""],
            ],
          ],
        ],
      },
      {
        t: "p",
        r: [
          [
            "For every question you miss, write the corrected answer in your own words in a notebook.",
            "",
          ],
          [
            " Retry those questions after 1 day, 3 days, and 7 days (spaced repetition).",
            "",
          ],
        ],
      },
    ],
  },
  {
    id: "p30-block-1-additions-programming-core",
    title: "Block 1 Additions: Programming Core",
    group: "Supplement: Gap-Check Additions",
    blk: "1",
    items: [
      {
        t: "p",
        r: [
          [
            "After checking the guide against all 20 subjects, these topics were missing or too thin.",
            "",
          ],
          [
            " Each block below extends the matching block above; read it right after the original block.",
            "",
          ],
          [
            " Extra questions for this material are at the end (Q127 onward).",
            "",
          ],
        ],
      },
      { t: "h", lv: 3, x: "Fundamentals of Programming (extra)", pg: 60 },
      {
        t: "ul",
        i: [
          [
            ["Number systems:", "b"],
            [
              " binary, octal, decimal, hexadecimal; conversion by repeated",
              "",
            ],
            [
              " division; two's complement for negatives (invert bits, add 1). Python: ",
              "",
            ],
            ["bin()", "c"],
            [", ", ""],
            ["oct()", "c"],
            [",", ""],
            [" ", ""],
            ["hex()", "c"],
            [", ", ""],
            ["int('1010', 2)", "c"],
            [".", ""],
          ],
          [
            ["Algorithm properties:", "b"],
            [" finiteness, definiteness, input, output, effectiveness.", ""],
            [" ", ""],
            ["Flowchart symbols:", "b"],
            [
              " oval (start/stop), rectangle (process), diamond (decision),",
              "",
            ],
            [" parallelogram (input/output), arrows (flow).", ""],
          ],
          [
            ["Compiler vs interpreter:", "b"],
            [" compiler translates the whole program first (C, C++);", ""],
            [
              " interpreter runs line by line (Python); Python compiles to bytecode that the",
              "",
            ],
            [" interpreter executes.", ""],
          ],
          [
            ["Paradigms:", "b"],
            [" procedural, object-oriented, functional, declarative.", ""],
          ],
          [
            ["Complexity rules:", "b"],
            [
              " drop constants and lower-order terms; sequential blocks add;",
              "",
            ],
            [
              " nested loops multiply; halving the input each step gives log n.",
              "",
            ],
          ],
          [
            ["Debugging:", "b"],
            [
              " read the traceback from the bottom, use print/logging, breakpoints",
              "",
            ],
            [" (", ""],
            ["pdb", "c"],
            [
              "), minimal reproducible examples. Error types: syntax, runtime, logical.",
              "",
            ],
          ],
          [
            ["Common bug:", "b"],
            [" mutable default argument (", ""],
            ["def f(x, lst=[])", "c"],
            [" reuses one list across", ""],
            [" calls). Use ", ""],
            ["None", "c"],
            [" and create inside.", ""],
          ],
        ],
      },
      { t: "h", lv: 3, x: "Python Programming (extra)", pg: 61 },
      {
        t: "ul",
        i: [
          [
            ["Slicing:", "b"],
            [" ", ""],
            ["a[start:stop:step]", "c"],
            ["; ", ""],
            ["a[::-1]", "c"],
            [" reverses; negative indices count from the", ""],
            [" end.", ""],
          ],
          [
            ["Set operations:", "b"],
            [" ", ""],
            ["|", "c"],
            [" union, ", ""],
            ["&", "c"],
            [" intersection, ", ""],
            ["-", "c"],
            [" difference, ", ""],
            ["^", "c"],
            [" symmetric difference.", ""],
          ],
          [
            ["Useful standard modules:", "b"],
            [" ", ""],
            ["collections", "c"],
            [" (Counter, defaultdict, deque, namedtuple),", ""],
            [" ", ""],
            ["itertools", "c"],
            [" (chain, product, permutations, combinations, groupby), ", ""],
            ["functools", "c"],
            [" (reduce, partial, lru_cache), ", ""],
            ["datetime", "c"],
            [", ", ""],
            ["random", "c"],
            [", ", ""],
            ["os", "c"],
            [", ", ""],
            ["pathlib", "c"],
            [", ", ""],
            ["json", "c"],
            [", ", ""],
            ["csv", "c"],
            [", ", ""],
            ["re", "c"],
            [".", ""],
          ],
          [
            ["NumPy details:", "b"],
            [
              " broadcasting rule (trailing dimensions must match or be 1); ",
              "",
            ],
            ["axis=0", "c"],
            [" operates down rows (per column), ", ""],
            ["axis=1", "c"],
            [" across columns; views vs copies;", ""],
            [" ", ""],
            ["np.where", "c"],
            [", ", ""],
            ["np.argsort", "c"],
            [", boolean masking, ", ""],
            ["np.random.seed", "c"],
            [".", ""],
          ],
          [
            ["Pandas details:", "b"],
            [" ", ""],
            ["merge(how='inner|left|right|outer')", "c"],
            [", ", ""],
            ["melt", "c"],
            [" (wide to long),", ""],
            [" ", ""],
            ["pivot", "c"],
            [", ", ""],
            ["pivot_table", "c"],
            [", ", ""],
            ["groupby().agg()", "c"],
            [", ", ""],
            ["transform", "c"],
            [", ", ""],
            ["cut", "c"],
            [" /", ""],
            ["qcut", "c"],
            [" (binning), ", ""],
            ["str", "c"],
            [" and", ""],
            [" ", ""],
            ["dt", "c"],
            [" accessors, ", ""],
            ["astype('category')", "c"],
            [", ", ""],
            ["to_datetime", "c"],
            [", ", ""],
            ["resample", "c"],
            [", ", ""],
            ["rolling", "c"],
            [", ", ""],
            ["shift", "c"],
            [",", ""],
            [" ", ""],
            ["duplicated", "c"],
            [", ", ""],
            ["clip", "c"],
            [".", ""],
          ],
        ],
      },
      {
        t: "code",
        x: "import pandas as pd\ndf = pd.read_csv('sales.csv', parse_dates=['date'])\nmonthly = (df.assign(month=df['date'].dt.to_period('M'))\n             .groupby('month')\n             .agg(total=('amount', 'sum'), orders=('id', 'count'))\n             .reset_index())",
      },
      { t: "h", lv: 3, x: "Data Structures (extra)", pg: 61 },
      {
        t: "ul",
        i: [
          [
            ["Dynamic programming:", "b"],
            [
              " break into overlapping subproblems, store results. Top-down",
              "",
            ],
            [" = memoization (", ""],
            ["@lru_cache", "c"],
            ["), bottom-up = tabulation. Classics: Fibonacci, 0/1", ""],
            [
              " knapsack, longest common subsequence (LCS), coin change, edit distance.",
              "",
            ],
          ],
          [
            ["Greedy:", "b"],
            [
              " locally optimal choices (activity selection, Huffman coding, Kruskal, Prim,",
              "",
            ],
            [" Dijkstra).", ""],
          ],
          [
            ["Backtracking:", "b"],
            [" N-Queens, subset sum, Sudoku, permutations.", ""],
          ],
          [
            ["Patterns:", "b"],
            [
              " two pointers, sliding window, fast/slow pointers (cycle detection), prefix",
              "",
            ],
            [" sums, monotonic stack.", ""],
          ],
          [
            ["Extra structures:", "b"],
            [
              " trie (prefix search, autocomplete), union-find (disjoint sets; union",
              "",
            ],
            [
              " by rank, path compression), B-tree (used in databases and file systems), red-black",
              "",
            ],
            [
              " tree, segment tree, bloom filter (probabilistic set membership), deque, circular buffer.",
              "",
            ],
          ],
          [
            ["Tree terms:", "b"],
            [
              " full, complete, perfect, balanced binary trees; max nodes at level L is 2^L;",
              "",
            ],
            [" height h tree holds at most 2^(h+1) - 1 nodes.", ""],
          ],
          [
            ["Graph terms:", "b"],
            [
              " degree, path, cycle, connected component, DAG, bipartite, adjacency",
              "",
            ],
            [" list vs matrix.", ""],
          ],
        ],
      },
      {
        t: "code",
        x: "import heapq\ndef dijkstra(graph, src):\n    dist = {n: float('inf') for n in graph}\n    dist[src] = 0\n    pq = [(0, src)]\n    while pq:\n        d, u = heapq.heappop(pq)\n        if d > dist[u]:\n            continue\n        for v, w in graph[u]:\n            if d + w < dist[v]:\n                dist[v] = d + w\n                heapq.heappush(pq, (dist[v], v))\n    return dist\nfrom collections import deque\ndef bfs(graph, start):\n    seen, q, order = {start}, deque([start]), []\n    while q:\n        u = q.popleft(); order.append(u)\n        for v in graph[u]:\n            if v not in seen:\n                seen.add(v); q.append(v)\n    return order\ndef binary_search(a, target):\n    lo, hi = 0, len(a) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if a[mid] == target: return mid\n        if a[mid] < target: lo = mid + 1\n        else: hi = mid - 1\n    return -1",
      },
      {
        t: "ul",
        i: [
          [
            ["Master theorem idea:", "b"],
            [
              " T(n) = aT(n/b) + f(n). Merge sort: a = 2, b = 2, f = n gives O(n log",
              "",
            ],
            [" n). Binary search: a = 1, b = 2, f = 1 gives O(log n).", ""],
          ],
        ],
      },
      { t: "h", lv: 3, x: "Expert Python (extra)", pg: 63 },
      {
        t: "ul",
        i: [
          [
            ["Standard-library power tools:", "b"],
            [" ", ""],
            ["collections", "c"],
            [", ", ""],
            ["itertools", "c"],
            [", ", ""],
            ["functools", "c"],
            [", ", ""],
            ["contextlib", "c"],
            [",", ""],
            [" ", ""],
            ["dataclasses", "c"],
            [", ", ""],
            ["typing", "c"],
            [" (", ""],
            ["List", "c"],
            [", ", ""],
            ["Dict", "c"],
            [", ", ""],
            ["Optional", "c"],
            [", ", ""],
            ["Union", "c"],
            [", ", ""],
            ["Protocol", "c"],
            ["), ", ""],
            ["abc", "c"],
            [", ", ""],
            ["enum", "c"],
            [".", ""],
          ],
          [
            ["Asyncio:", "b"],
            [" ", ""],
            ["async def", "c"],
            [", ", ""],
            ["await", "c"],
            [", event loop, ", ""],
            ["asyncio.gather", "c"],
            ["; suits many concurrent I/O", ""],
            [" operations (network calls) on one thread.", ""],
          ],
        ],
      },
      {
        t: "code",
        x: "import asyncio\nasync def fetch(i):\n    await asyncio.sleep(1)\n    return i\nasync def main():\n    print(await asyncio.gather(*(fetch(i) for i in range(5))))\nasyncio.run(main())",
      },
      {
        t: "ul",
        i: [
          [
            ["Advanced object model:", "b"],
            [" ", ""],
            ["__slots__", "c"],
            [" (saves memory), descriptors, metaclasses", ""],
            [" (classes that create classes), ", ""],
            ["__call__", "c"],
            [", operator overloading,", ""],
            [" ", ""],
            ["__enter__", "c"],
            [" /", ""],
            ["__exit__", "c"],
            [", ", ""],
            ["__iter__", "c"],
            [" /", ""],
            ["__next__", "c"],
            [".", ""],
          ],
          [
            ["Design principles:", "b"],
            [
              " SOLID (Single responsibility, Open-closed, Liskov substitution,",
              "",
            ],
            [
              " Interface segregation, Dependency inversion); DRY; composition over inheritance.",
              "",
            ],
          ],
          [
            ["Design patterns:", "b"],
            [
              " Singleton (one instance), Factory (create objects without naming",
              "",
            ],
            [
              " the class), Observer (publish/subscribe), Strategy (swap algorithms), Decorator,",
              "",
            ],
            [" Adapter.", ""],
          ],
          [
            ["Testing:", "b"],
            [" ", ""],
            ["pytest", "c"],
            [" fixtures, ", ""],
            ["@pytest.mark.parametrize", "c"],
            [", mocking (", ""],
            ["unittest.mock", "c"],
            ["),", ""],
            [" coverage, test-driven development.", ""],
          ],
          [
            ["Project quality:", "b"],
            [" ", ""],
            ["logging", "c"],
            [" levels (DEBUG, INFO, WARNING, ERROR, CRITICAL),", ""],
            [" ", ""],
            ["argparse", "c"],
            [", config files, linting (", ""],
            ["flake8", "c"],
            [", ", ""],
            ["ruff", "c"],
            ["), formatting (", ""],
            ["black", "c"],
            ["), type checking", ""],
            [" (", ""],
            ["mypy", "c"],
            ["), pre-commit hooks, ", ""],
            ["pyproject.toml", "c"],
            [", project layout (", ""],
            ["src/", "c"],
            [", ", ""],
            ["tests/", "c"],
            [").", ""],
          ],
          [
            ["Memory:", "b"],
            [" reference counting plus cyclic garbage collector; ", ""],
            ["sys.getsizeof", "c"],
            ["; weak", ""],
            [" references; generators and ", ""],
            ["__slots__", "c"],
            [" to cut memory.", ""],
          ],
        ],
      },
    ],
  },
  {
    id: "p31-block-2-additions-data-handling-and-da",
    title: "Block 2 Additions: Data Handling and Databases",
    group: "Supplement: Gap-Check Additions",
    blk: "2",
    items: [
      { t: "h", lv: 3, x: "SQL (extra)", pg: 64 },
      {
        t: "ul",
        i: [
          [
            ["Views", "b"],
            [" (saved queries), ", ""],
            ["materialized views", "b"],
            [" (stored results), ", ""],
            ["stored procedures", "b"],
            [",", ""],
            [" ", ""],
            ["functions", "b"],
            [", ", ""],
            ["triggers", "b"],
            [" (fire on insert/update/delete), ", ""],
            ["cursors", "b"],
            [".", ""],
          ],
          [["Transactions example:", "b"]],
        ],
      },
      {
        t: "code",
        x: "BEGIN;\nUPDATE accounts SET balance = balance - 500 WHERE id = 1;\nUPDATE accounts SET balance = balance + 500 WHERE id = 2;\nCOMMIT;   -- or ROLLBACK on error",
      },
      {
        t: "ul",
        i: [
          [
            ["Window frames:", "b"],
            [" ", ""],
            ["ROWS BETWEEN 2 PRECEDING AND CURRENT ROW", "c"],
            [" gives a 3-row", ""],
            [" moving average; ", ""],
            ["LAG(col, 1)", "c"],
            [" previous row, ", ""],
            ["LEAD(col, 1)", "c"],
            [" next row, ", ""],
            ["NTILE(4)", "c"],
            [" quartiles, ", ""],
            ["FIRST_VALUE", "c"],
            [", ", ""],
            ["LAST_VALUE", "c"],
            [".", ""],
          ],
          [
            ["Correlated subquery:", "b"],
            [
              " inner query references the outer row, e.g. employees earning",
              "",
            ],
            [" more than their department average.", ""],
          ],
        ],
      },
      {
        t: "code",
        x: "SELECT e.name, e.salary\nFROM employees e\nWHERE e.salary > (SELECT AVG(salary) FROM employees WHERE department = \ne.department);",
      },
      { t: "ul", i: [[["Pivot with CASE:", "b"]]] },
      {
        t: "code",
        x: "SELECT product,\n       SUM(CASE WHEN month = 'Jan' THEN sales END) AS jan,\n       SUM(CASE WHEN month = 'Feb' THEN sales END) AS feb\nFROM sales GROUP BY product;",
      },
      {
        t: "ul",
        i: [
          [
            ["Interview-style patterns:", "b"],
            [" nth highest salary (", ""],
            ["DENSE_RANK", "c"],
            ["), consecutive-day logins", ""],
            [" (date minus ", ""],
            ["ROW_NUMBER", "c"],
            [" gives a constant per streak), month-over-month growth", ""],
            [" (", ""],
            ["LAG", "c"],
            ["), top N per group, deduplication (", ""],
            ["ROW_NUMBER() ... WHERE rn = 1", "c"],
            ["), finding", ""],
            [" gaps, self join for manager-employee pairs.", ""],
          ],
          [
            ["Useful functions:", "b"],
            [" ", ""],
            ["COALESCE", "c"],
            [", ", ""],
            ["NULLIF", "c"],
            [", ", ""],
            ["CAST", "c"],
            [", ", ""],
            ["CONCAT", "c"],
            [", ", ""],
            ["SUBSTRING", "c"],
            [", ", ""],
            ["TRIM", "c"],
            [",", ""],
            [" ", ""],
            ["DATE_TRUNC", "c"],
            [", ", ""],
            ["EXTRACT", "c"],
            [", ", ""],
            ["DATEDIFF", "c"],
            [", ", ""],
            ["LIKE", "c"],
            [" /", ""],
            ["ILIKE", "c"],
            [", ", ""],
            ["BETWEEN", "c"],
            [", ", ""],
            ["IN", "c"],
            [".", ""],
          ],
          [
            ["Locking and concurrency:", "b"],
            [" shared vs exclusive locks, deadlock, optimistic vs", ""],
            [" pessimistic locking, MVCC.", ""],
          ],
          [["Python and SQL:", "b"]],
        ],
      },
      {
        t: "code",
        x: "import sqlite3, pandas as pd\nconn = sqlite3.connect('shop.db')\ndf = pd.read_sql('SELECT * FROM orders WHERE amount > 100', conn)",
      },
      {
        t: "ul",
        i: [
          [
            ["Query optimization:", "b"],
            [
              " use indexes on join/filter columns, avoid functions on indexed",
              "",
            ],
            [" columns in ", ""],
            ["WHERE", "c"],
            [", select only needed columns, read ", ""],
            ["EXPLAIN", "c"],
            [" plans, partition large", ""],
            [" tables.", ""],
          ],
        ],
      },
      { t: "h", lv: 3, x: "Unstructured Databases (extra)", pg: 65 },
      {
        t: "ul",
        i: [
          [
            ["Redis:", "b"],
            [
              " in-memory key-value store with data types: string, list, set, sorted set, hash,",
              "",
            ],
            [" stream; commands ", ""],
            ["SET", "c"],
            [", ", ""],
            ["GET", "c"],
            [", ", ""],
            ["INCR", "c"],
            [", ", ""],
            ["LPUSH", "c"],
            [", ", ""],
            ["SADD", "c"],
            [", ", ""],
            ["ZADD", "c"],
            [", ", ""],
            ["HSET", "c"],
            [", ", ""],
            ["EXPIRE", "c"],
            [" (TTL). Uses:", ""],
            [" caching, sessions, rate limiting, leaderboards, pub/sub.", ""],
          ],
          [
            ["Cassandra:", "b"],
            [
              " wide-column, masterless ring, tunable consistency; data modelled around",
              "",
            ],
            [" queries; ", ""],
            ["partition key", "b"],
            [" decides node placement, ", ""],
            ["clustering key", "b"],
            [" orders rows within a", ""],
            [" partition; excellent write throughput.", ""],
          ],
          [
            ["Neo4j (Cypher):", "b"],
            [" ", ""],
            ["CREATE (a:Person {name:'Asha'})", "c"],
            [", ", ""],
            ["MATCH (a)-[:FRIEND]->(b) RETURN b", "c"],
            [
              "; strong for multi-hop relationships (recommendations, fraud rings).",
              "",
            ],
          ],
          [
            ["Search engines:", "b"],
            [" Elasticsearch uses an ", ""],
            ["inverted index", "b"],
            [" (term to documents) for full-", ""],
            [" text search and log analytics.", ""],
          ],
          [
            ["MongoDB extras:", "b"],
            [" query operators ", ""],
            ["$gt", "c"],
            [", ", ""],
            ["$in", "c"],
            [", ", ""],
            ["$and", "c"],
            [", ", ""],
            ["$regex", "c"],
            ["; update operators", ""],
            [" ", ""],
            ["$set", "c"],
            [", ", ""],
            ["$inc", "c"],
            [", ", ""],
            ["$push", "c"],
            ["; indexes (single, compound, text, TTL); replica sets (high", ""],
            [" availability) and sharding (scale out); schema validation.", ""],
          ],
        ],
      },
      {
        t: "code",
        x: "from pymongo import MongoClient\ncol = MongoClient()['shop']['orders']\ncol.insert_one({'customer': 'Ravi', 'amount': 450})\nfor d in col.find({'amount': {'$gt': 100}}).sort('amount', -1):\n    print(d)",
      },
      {
        t: "ul",
        i: [
          [
            ["Consistency models:", "b"],
            [" strong, eventual, causal, read-your-writes. ", ""],
            ["Quorum:", "b"],
            [" R + W > N", ""],
            [" guarantees reading the latest write.", ""],
          ],
          [
            ["Handling unstructured data:", "b"],
            [" object storage for images, video, documents; metadata", ""],
            [" in a database; ", ""],
            ["polyglot persistence", "b"],
            [" means using several database types in one", ""],
            [
              " system, each for what it does best; data lakes hold raw files.",
              "",
            ],
          ],
        ],
      },
      { t: "h", lv: 3, x: "Data Science Toolkits (extra)", pg: 66 },
      {
        t: "table",
        rows: [
          [[["Git command", ""]], [["Purpose", ""]]],
          [
            [
              ["git status", "c"],
              [", ", ""],
              ["git log", "c"],
            ],
            [["Inspect state and history", ""]],
          ],
          [[["git diff", "c"]], [["See unstaged changes", ""]]],
          [[["git stash", "c"]], [["Shelve work in progress", ""]]],
          [
            [
              ["git checkout -b feat", "c"],
              [" / ", ""],
              ["git switch -c feat", "c"],
            ],
            [["New branch", ""]],
          ],
          [
            [
              ["git merge", "c"],
              [", ", ""],
              ["git rebase", "c"],
            ],
            [
              ["Combine histories (rebase rewrites for a", ""],
              [" linear history)", ""],
            ],
          ],
          [
            [
              ["git revert", "c"],
              [" vs ", ""],
              ["git reset", "c"],
            ],
            [["Undo by new commit vs move history pointer", ""]],
          ],
          [
            [
              ["git fetch", "c"],
              [" vs ", ""],
              ["git pull", "c"],
            ],
            [["Download only vs download and merge", ""]],
          ],
        ],
      },
      {
        t: "ul",
        i: [
          [
            ["Environments:", "b"],
            [" ", ""],
            ["python -m venv env", "c"],
            [", ", ""],
            ["conda create -n ds python=3.11", "c"],
            [", ", ""],
            ["pip freeze > requirements.txt", "c"],
            [", ", ""],
            ["conda env export", "c"],
            [".", ""],
          ],
          [
            ["Jupyter:", "b"],
            [" magic commands ", ""],
            ["%timeit", "c"],
            [", ", ""],
            ["%matplotlib inline", "c"],
            [", ", ""],
            ["%load_ext", "c"],
            [", ", ""],
            ["!pip install", "c"],
            ["; restart and run all before sharing; convert with ", ""],
            ["nbconvert", "c"],
            [".", ""],
          ],
          [
            ["Docker for data science:", "b"],
            [" a Dockerfile defines the environment so code runs", ""],
            [" identically anywhere.", ""],
          ],
          [
            ["Spark essentials:", "b"],
            [" driver and executors, lazy evaluation, transformations (", ""],
            ["filter", "c"],
            [",", ""],
            [" ", ""],
            ["map", "c"],
            [", ", ""],
            ["groupBy", "c"],
            [") vs actions (", ""],
            ["count", "c"],
            [", ", ""],
            ["collect", "c"],
            ["), narrow vs wide transformations", ""],
            [" (shuffle), partitions, caching.", ""],
          ],
        ],
      },
      {
        t: "code",
        x: "from pyspark.sql import SparkSession\nspark = SparkSession.builder.appName('demo').getOrCreate()\ndf = spark.read.csv('data.csv', header=True, inferSchema=True)\ndf.groupBy('city').avg('sales').show()",
      },
      {
        t: "ul",
        i: [
          [
            ["Workflow tools:", "b"],
            [" Airflow (scheduling DAGs), DVC (data versioning), MLflow", ""],
            [
              " (experiment tracking), Kaggle and Colab (free compute), cookiecutter project",
              "",
            ],
            [" templates. Typical project folders: ", ""],
            ["data/", "c"],
            [", ", ""],
            ["notebooks/", "c"],
            [", ", ""],
            ["src/", "c"],
            [", ", ""],
            ["models/", "c"],
            [", ", ""],
            ["reports/", "c"],
            [",", ""],
            [" ", ""],
            ["tests/", "c"],
            [".", ""],
          ],
        ],
      },
    ],
  },
  {
    id: "p32-block-3-additions-statistics-and-analy",
    title: "Block 3 Additions: Statistics and Analytics",
    group: "Supplement: Gap-Check Additions",
    blk: "3",
    items: [
      { t: "h", lv: 3, x: "Statistical Analytics (extra)", pg: 67 },
      {
        t: "table",
        rows: [
          [[["Distribution", ""]], [["Use", ""]], [["Key facts", ""]]],
          [
            [["Binomial(n, p)", ""]],
            [
              ["Number of successes in n", ""],
              [" trials", ""],
            ],
            [["Mean np, variance np(1-p)", ""]],
          ],
          [
            [["Poisson(λ)", ""]],
            [["Count of events per interval", ""]],
            [["Mean = variance = λ", ""]],
          ],
          [
            [["Normal(μ, σ²)", ""]],
            [
              ["Natural variation, sample", ""],
              [" means", ""],
            ],
            [["68-95-99.7 rule", ""]],
          ],
          [
            [["Exponential(λ)", ""]],
            [["Waiting time between events", ""]],
            [["Mean 1/λ, memoryless", ""]],
          ],
          [
            [["Uniform(a, b)", ""]],
            [["Equal likelihood", ""]],
            [["Mean (a+b)/2", ""]],
          ],
          [
            [["t", ""]],
            [["Small-sample inference", ""]],
            [
              ["Heavier tails; approaches normal as df", ""],
              [" grows", ""],
            ],
          ],
          [
            [["Chi-square", ""]],
            [["Variance, categorical tests", ""]],
            [["Sum of squared standard normals", ""]],
          ],
        ],
      },
      {
        t: "ul",
        i: [
          [
            ["Binomial example:", "b"],
            [
              " P(exactly 3 heads in 5 fair tosses) = C(5,3)(0.5)⁵ = 10/32 = 0.3125.",
              "",
            ],
          ],
          [
            ["Estimation:", "b"],
            [
              " maximum likelihood estimation (MLE) picks parameters that maximize",
              "",
            ],
            [
              " the likelihood of the observed data; the sample mean is the MLE for a normal mean.",
              "",
            ],
          ],
          [
            ["Bootstrap:", "b"],
            [
              " resample the data with replacement many times to estimate a statistic's",
              "",
            ],
            [" uncertainty without distribution assumptions.", ""],
          ],
          [
            ["Effect size:", "b"],
            [
              " Cohen's d = (mean₁ - mean₂) / pooled SD; statistical significance is not",
              "",
            ],
            [" practical importance.", ""],
          ],
          [
            ["Multiple testing:", "b"],
            [
              " many tests inflate false positives; correct with Bonferroni (α/m) or",
              "",
            ],
            [" Benjamini-Hochberg (false discovery rate).", ""],
          ],
          [
            ["Power analysis:", "b"],
            [
              " sample size depends on effect size, α, and desired power (commonly",
              "",
            ],
            [" 0.8).", ""],
          ],
          [
            ["Non-parametric tests:", "b"],
            [" Mann-Whitney U (two independent groups), Wilcoxon signed-", ""],
            [
              " rank (paired), Kruskal-Wallis (3+ groups), Spearman rank correlation.",
              "",
            ],
          ],
          [
            ["Bayesian vs frequentist:", "b"],
            [" frequentist treats parameters as fixed and uses long-run", ""],
            [
              " frequencies; Bayesian treats parameters as random, combining prior and likelihood",
              "",
            ],
            [" into a posterior.", ""],
          ],
          [
            ["Regression diagnostics:", "b"],
            [" residual plots, Q-Q plot, VIF above about 5-10 signals", ""],
            [
              " multicollinearity, Breusch-Pagan (heteroscedasticity), Durbin-Watson",
              "",
            ],
            [
              " (autocorrelation in residuals), Cook's distance (influential points).",
              "",
            ],
          ],
          [
            ["ANOVA logic:", "b"],
            [
              " compares between-group variance with within-group variance; F =",
              "",
            ],
            [" MS_between / MS_within.", ""],
          ],
          [
            ["Paradoxes and traps:", "b"],
            [
              " Simpson's paradox (trend reverses when groups are combined),",
              "",
            ],
            [" base-rate fallacy, survivorship bias, p-hacking.", ""],
          ],
        ],
      },
      {
        t: "code",
        x: "import statsmodels.api as sm\nX = sm.add_constant(df[['age', 'income']])\nmodel = sm.OLS(df['spend'], X).fit()\nprint(model.summary())   # coefficients, p-values, R-squared, F-statistic",
      },
      {
        t: "ul",
        i: [
          [
            ["Reading a regression summary:", "b"],
            [" coefficient = change in y per unit x (others fixed);", ""],
            [
              " small p-value = coefficient differs from zero; R² = share of variance explained; F-test =",
              "",
            ],
            [" overall model significance.", ""],
          ],
        ],
      },
      { t: "h", lv: 3, x: "Insight Analytics (extra)", pg: 68 },
      {
        t: "table",
        rows: [
          [[["Goal", ""]], [["Best chart", ""]]],
          [[["Compare categories", ""]], [["Bar chart", ""]]],
          [[["Trend over time", ""]], [["Line chart", ""]]],
          [[["Distribution", ""]], [["Histogram, box plot, violin", ""]]],
          [[["Relationship of two numbers", ""]], [["Scatter plot", ""]]],
          [
            [["Part of a whole (few parts)", ""]],
            [["Stacked bar or pie (sparingly)", ""]],
          ],
          [[["Correlation matrix", ""]], [["Heatmap", ""]]],
          [[["Flow or conversion", ""]], [["Funnel, Sankey", ""]]],
          [[["Geography", ""]], [["Choropleth map", ""]]],
        ],
      },
      {
        t: "ul",
        i: [
          [
            ["Data quality dimensions:", "b"],
            [" accuracy, completeness, consistency, timeliness, validity,", ""],
            [" uniqueness.", ""],
          ],
          [
            ["Relationship measures by variable type:", "b"],
            [" numeric-numeric Pearson/Spearman;", ""],
            [
              " categorical-categorical Cramér's V or chi-square; numeric-categorical point-biserial,",
              "",
            ],
            [
              " ANOVA, or group comparisons; mutual information for any type.",
              "",
            ],
          ],
          [
            ["Customer metric formulas:", "b"],
            [
              " churn rate = customers lost / customers at start; retention",
              "",
            ],
            [
              " = 1 - churn; CAC = acquisition spend / new customers; CLV ≈ average margin per",
              "",
            ],
            [
              " period × expected lifetime; conversion rate = conversions / visitors; ARPU = revenue /",
              "",
            ],
            [" users.", ""],
          ],
          [
            ["Segmentation:", "b"],
            [
              " RFM scoring, k-means clusters, then profile each segment and attach",
              "",
            ],
            [" an action.", ""],
          ],
          [
            ["Storytelling frame:", "b"],
            [" context → problem → evidence → insight → recommendation →", ""],
            [
              " expected impact. Lead with the answer, one message per chart, annotate key points.",
              "",
            ],
          ],
          [
            ["Common analytic mistakes:", "b"],
            [" confusing correlation with causation, cherry-picking,", ""],
            [
              " truncated axes, ignoring seasonality, ignoring sample size, double-counting.",
              "",
            ],
          ],
          [
            ["Ethics and privacy:", "b"],
            [
              " consent, anonymization, GDPR basics (lawful basis, right to",
              "",
            ],
            [" erasure), bias in data.", ""],
          ],
        ],
      },
      { t: "h", lv: 3, x: "Business Intelligence (extra)", pg: 69 },
      {
        t: "ul",
        i: [
          [
            ["Kimball vs Inmon:", "b"],
            [" Kimball builds department data marts first (bottom-up,", ""],
            [
              " dimensional); Inmon builds a normalized enterprise warehouse first (top-down). ",
              "",
            ],
            ["Data", "b"],
            [" ", ""],
            ["Vault", "b"],
            [" (hubs, links, satellites) suits auditability and change.", ""],
          ],
          [
            ["Modern data stack:", "b"],
            [" ingestion (Fivetran, Airbyte), cloud warehouse (Snowflake,", ""],
            [
              " BigQuery, Redshift), transformation (dbt), BI (Power BI, Tableau, Looker).",
              "",
            ],
          ],
          [
            ["Metadata, lineage, master data management (MDM):", "b"],
            [" where data came from, what it", ""],
            [
              " means, and one trusted version of key entities (customer, product).",
              "",
            ],
          ],
          [
            ["KPI vs metric:", "b"],
            [
              " a KPI is a metric tied directly to a strategic goal. Good KPIs are SMART",
              "",
            ],
            [" (specific, measurable, achievable, relevant, time-bound).", ""],
          ],
          [
            ["Power BI essentials:", "b"],
            [" Power Query (M language) for cleaning, data model with", ""],
            [
              " relationships (one-to-many, filter direction), DAX measures, row-level security.",
              "",
            ],
          ],
        ],
      },
      {
        t: "code",
        x: "Total Sales = SUM(Sales[Amount])\nSales LY = CALCULATE([Total Sales], SAMEPERIODLASTYEAR('Date'[Date]))\nYoY % = DIVIDE([Total Sales] - [Sales LY], [Sales LY])",
      },
      {
        t: "ul",
        i: [
          [
            ["Measure vs calculated column (DAX):", "b"],
            [" measures compute at query time in filter", ""],
            [
              " context; calculated columns are computed row by row and stored.",
              "",
            ],
          ],
          [
            ["Dashboard design:", "b"],
            [
              " answer one business question per page, place the key KPI top-",
              "",
            ],
            [
              " left, limit colours, use consistent scales, enable drill-through, and test on the target",
              "",
            ],
            [" device.", ""],
          ],
          [
            ["Retail star schema example:", "b"],
            [" ", ""],
            [
              "fact_sales(date_key, product_key, customer_key, store_key, quantity, revenue)",
              "c",
            ],
            [" with dimensions ", ""],
            ["dim_date", "c"],
            [", ", ""],
            ["dim_product", "c"],
            [",", ""],
            [" ", ""],
            ["dim_customer", "c"],
            [", ", ""],
            ["dim_store", "c"],
            [".", ""],
          ],
        ],
      },
      {
        t: "code",
        x: "SELECT d.year, p.category, SUM(f.revenue) AS revenue\nFROM fact_sales f\nJOIN dim_date d ON f.date_key = d.date_key\nJOIN dim_product p ON f.product_key = p.product_key\nGROUP BY d.year, p.category;",
      },
    ],
  },
  {
    id: "p33-block-4-additions-machine-learning",
    title: "Block 4 Additions: Machine Learning",
    group: "Supplement: Gap-Check Additions",
    blk: "4",
    items: [
      { t: "h", lv: 3, x: "Machine Learning Models (extra)", pg: 70 },
      {
        t: "ul",
        i: [
          [
            ["Linear regression solution:", "b"],
            [" closed form (normal equation) θ = (XᵀX)⁻¹Xᵀy, or gradient", ""],
            [" descent for large data. Loss: MSE = (1/n)Σ(y - ŷ)².", ""],
          ],
          [
            ["Gradient descent variants:", "b"],
            [" batch (all data per step, stable, slow), stochastic (one", ""],
            [
              " sample, noisy, fast), mini-batch (compromise, standard). Too large a learning rate",
              "",
            ],
            [" diverges; too small crawls.", ""],
          ],
          [
            ["Logistic regression loss:", "b"],
            [
              " log-loss = -(1/n)Σ[y log p + (1 - y) log(1 - p)]. Coefficients are",
              "",
            ],
            [
              " log-odds; odds ratio = e^β. Multi-class by one-vs-rest or softmax.",
              "",
            ],
          ],
          [
            ["KNN:", "b"],
            [
              " distance metrics are Euclidean, Manhattan, Minkowski, cosine; small k overfits,",
              "",
            ],
            [" large k underfits; the ", ""],
            ["curse of dimensionality", "b"],
            [" makes distances less meaningful in", ""],
            [" high dimensions.", ""],
          ],
          [
            ["Decision trees:", "b"],
            [" stop by max depth, min samples per leaf; ", ""],
            ["pruning", "b"],
            [" (pre or post) fights", ""],
            [
              " overfitting; regression trees split to reduce variance (MSE); feature importance from",
              "",
            ],
            [" impurity decrease.", ""],
          ],
          [
            ["SVM:", "b"],
            [
              " support vectors are the points defining the margin; soft margin parameter C",
              "",
            ],
            [
              " (large C = narrow margin, fewer violations, risk of overfitting); RBF kernel parameter γ",
              "",
            ],
            [" (large γ = wiggly boundary).", ""],
          ],
          [
            ["Naive Bayes variants:", "b"],
            [
              " Gaussian (continuous), Multinomial (counts, text), Bernoulli",
              "",
            ],
            [" (binary); ", ""],
            ["Laplace smoothing", "b"],
            [" avoids zero probabilities.", ""],
          ],
          [
            ["Clustering extras:", "b"],
            [
              " hierarchical linkage (single, complete, average, Ward); DBSCAN",
              "",
            ],
            [" parameters ", ""],
            ["eps", "c"],
            [" and ", ""],
            ["min_samples", "c"],
            [" (core, border, noise points, no need to specify k);", ""],
            [
              " Gaussian Mixture Models fitted by Expectation-Maximization (soft assignments); k-",
              "",
            ],
            [
              " means++ initialization; evaluation by silhouette, Davies-Bouldin, inertia.",
              "",
            ],
          ],
          [
            ["PCA steps:", "b"],
            [
              " standardize → covariance matrix → eigenvectors and eigenvalues → sort →",
              "",
            ],
            [
              " keep top components → project. Explained variance ratio chooses how many",
              "",
            ],
            [" components to keep (e.g. 95%).", ""],
          ],
          [
            ["Learning curves:", "b"],
            [
              " plot train and validation score against data size. Large gap =",
              "",
            ],
            [
              " overfitting (add data); both low = underfitting (more capacity).",
              "",
            ],
          ],
          [
            ["Model selection rule of thumb:", "b"],
            [" start with a simple baseline (logistic/linear regression", ""],
            [
              " or a dummy model), then try tree ensembles, then neural networks if data volume and",
              "",
            ],
            [
              " problem type justify it. No single model wins everywhere (no free lunch).",
              "",
            ],
          ],
          [
            ["ML workflow:", "b"],
            [
              " define problem and metric → collect data → split first → EDA →",
              "",
            ],
            [
              " preprocess → baseline → model and tune → evaluate once on test set → deploy and",
              "",
            ],
            [" monitor.", ""],
          ],
        ],
      },
      { t: "h", lv: 3, x: "Advance Machine Learning (extra)", pg: 71 },
      {
        t: "ul",
        i: [
          [
            ["Gradient boosting details:", "b"],
            [" shrinkage (learning rate), number of trees, tree depth,", ""],
            [" subsampling. XGBoost key parameters: ", ""],
            ["n_estimators", "c"],
            [", ", ""],
            ["learning_rate", "c"],
            [", ", ""],
            ["max_depth", "c"],
            [",", ""],
            [" ", ""],
            ["subsample", "c"],
            [", ", ""],
            ["colsample_bytree", "c"],
            [", ", ""],
            ["reg_alpha", "c"],
            [", ", ""],
            ["reg_lambda", "c"],
            [", early stopping on a", ""],
            [
              " validation set. LightGBM grows trees leaf-wise (fast); CatBoost handles categorical",
              "",
            ],
            [" features natively.", ""],
          ],
          [["Stacking code idea:", "b"]],
        ],
      },
      {
        t: "code",
        x: "from sklearn.ensemble import StackingClassifier, RandomForestClassifier\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.svm import SVC\nstack = StackingClassifier(\n    estimators=[('rf', RandomForestClassifier()), ('svc', \nSVC(probability=True))],\n    final_estimator=LogisticRegression(), cv=5)",
      },
      {
        t: "ul",
        i: [
          [
            ["Probability calibration:", "b"],
            [" make predicted probabilities match real frequencies (Platt", ""],
            [
              " scaling, isotonic regression, reliability curve, Brier score).",
              "",
            ],
          ],
          [
            ["Explainability:", "b"],
            [
              " global (feature importance, permutation importance, partial",
              "",
            ],
            [
              " dependence) vs local (LIME, SHAP). SHAP values assign each feature a contribution",
              "",
            ],
            [
              " to one prediction based on Shapley values from game theory.",
              "",
            ],
          ],
          [
            ["Reinforcement learning:", "b"],
            [" agent, environment, state, action, reward, policy, value", ""],
            [
              " function; Markov decision process (MDP); discount factor γ. ",
              "",
            ],
            ["Q-learning update:", "b"],
            [
              " Q(s,a) ← Q(s,a) + α[r + γ max Q(s',a') - Q(s,a)]. Exploration vs exploitation via ε-",
              "",
            ],
            [
              " greedy. Deep Q-Networks use a neural network for Q; policy-gradient methods",
              "",
            ],
            [" optimize the policy directly.", ""],
          ],
          [
            ["Semi-supervised and self-supervised learning:", "b"],
            [" use few labels plus many unlabelled", ""],
            [
              " samples (pseudo-labelling, consistency); self-supervised learns from tasks built from",
              "",
            ],
            [" the data itself (masked prediction, contrastive learning).", ""],
          ],
          [
            ["Active learning:", "b"],
            [" model asks for labels on the most uncertain samples.", ""],
          ],
          [
            ["Hyperparameter tuning in practice:", "b"],
            [" random search beats grid search when only a", ""],
            [
              " few parameters matter; Bayesian optimization (Optuna, Hyperopt) models the score",
              "",
            ],
            [
              " surface; use nested cross-validation for honest estimates; early stopping saves time.",
              "",
            ],
          ],
          [
            ["Fairness and bias:", "b"],
            [
              " sources are sampling bias, label bias, proxy variables; metrics",
              "",
            ],
            [
              " include demographic parity and equalized odds; mitigations are reweighing,",
              "",
            ],
            [" thresholds per group, and auditing.", ""],
          ],
          [
            ["Causal inference basics:", "b"],
            [" correlation vs causation, confounders, randomized", ""],
            [
              " experiments, difference-in-differences, propensity score matching, uplift modelling.",
              "",
            ],
          ],
          [
            ["Federated learning and privacy:", "b"],
            [" train across devices without moving raw data;", ""],
            [" differential privacy adds calibrated noise.", ""],
          ],
          [
            ["Model compression:", "b"],
            [" pruning, quantization, knowledge distillation.", ""],
          ],
          [
            ["Ensembling pitfalls:", "b"],
            [
              " correlated base models give little gain; stack with out-of-fold",
              "",
            ],
            [" predictions to avoid leakage.", ""],
          ],
          [
            ["Feature engineering recipes:", "b"],
            [" date parts (day of week, month, is_weekend), cyclical", ""],
            [
              " encoding (sin/cos), target/mean encoding with cross-fitting, interaction and",
              "",
            ],
            [
              " polynomial features, binning, log transform for skew, text length counts, aggregations",
              "",
            ],
            [" per entity, missing-value flags.", ""],
          ],
        ],
      },
      { t: "h", lv: 3, x: "ML Pipelines (extra)", pg: 73 },
      {
        t: "ul",
        i: [
          [
            ["Data validation:", "b"],
            [
              " schema checks, range checks, null-rate checks (tools: Great",
              "",
            ],
            [" Expectations, TensorFlow Data Validation).", ""],
          ],
          [
            ["Feature store:", "b"],
            [
              " shared, versioned features for training and serving (Feast); prevents",
              "",
            ],
            [" training-serving skew.", ""],
          ],
          [["Saving and serving a model:", "b"]],
        ],
      },
      {
        t: "code",
        x: "import joblib\njoblib.dump(grid.best_estimator_, 'model.joblib')\nfrom fastapi import FastAPI\nimport pandas as pd\napp = FastAPI()\nmodel = joblib.load('model.joblib')\n@app.post('/predict')\ndef predict(features: dict):\n    return {'prediction': model.predict(pd.DataFrame([features])).tolist()}",
      },
      {
        t: "ul",
        i: [
          [
            ["Orchestration and CI/CD:", "b"],
            [
              " Airflow, Prefect, Kubeflow Pipelines; tests for data, code,",
              "",
            ],
            [
              " and model; automated retraining triggers; containerized builds.",
              "",
            ],
          ],
          [
            ["Release strategies:", "b"],
            [" shadow deployment (new model runs silently), canary (small", ""],
            [" traffic share), A/B test, blue-green, rollback plan.", ""],
          ],
          [
            ["Monitoring metrics:", "b"],
            [
              " latency, throughput, error rate; data quality; drift statistics such",
              "",
            ],
            [" as ", ""],
            ["PSI", "b"],
            [" (Population Stability Index) and ", ""],
            ["KS test", "b"],
            ["; prediction distribution; business KPIs;", ""],
            [" delayed ground truth.", ""],
          ],
          [
            ["Training-serving skew:", "b"],
            [
              " features computed differently in training and production; fix",
              "",
            ],
            [" with shared code or a feature store.", ""],
          ],
          [
            ["Model registry and lineage:", "b"],
            [" track data version, code version, parameters, metrics,", ""],
            [" and approval stage for each model.", ""],
          ],
          [
            ["Cost and scale:", "b"],
            [
              " batch scoring vs online inference, caching, GPU vs CPU, autoscaling.",
              "",
            ],
          ],
        ],
      },
    ],
  },
  {
    id: "p34-block-5-additions-deep-learning-vision",
    title: "Block 5 Additions: Deep Learning, Vision, Language, Time Series",
    group: "Supplement: Gap-Check Additions",
    blk: "5",
    items: [
      { t: "h", lv: 3, x: "Neural Networks and Deep Learning (extra)", pg: 74 },
      {
        t: "ul",
        i: [
          [
            ["Weight initialization:", "b"],
            [
              " Xavier/Glorot (tanh, sigmoid) variance ≈ 2/(n_in + n_out); He",
              "",
            ],
            [
              " (ReLU) variance ≈ 2/n_in. Zero initialization fails because neurons stay identical.",
              "",
            ],
          ],
          [
            ["Learning-rate schedules:", "b"],
            [" step decay, cosine annealing, warm-up, reduce-on-plateau;", ""],
            [" ", ""],
            ["gradient clipping", "b"],
            [" controls exploding gradients; ", ""],
            ["early stopping", "b"],
            [" monitors validation", ""],
            [" loss.", ""],
          ],
          [
            ["Counting parameters:", "b"],
            [
              " a dense layer with n_in inputs and n_out outputs has n_in ×",
              "",
            ],
            [
              " n_out + n_out parameters. Example: 20 → 64 has 20×64 + 64 = 1,344.",
              "",
            ],
          ],
          [
            ["RNN details:", "b"],
            [
              " backpropagation through time (BPTT); bidirectional RNNs read both",
              "",
            ],
            [
              " directions; GRU has update and reset gates (fewer parameters than LSTM); seq2seq",
              "",
            ],
            [" encoder-decoder; teacher forcing.", ""],
          ],
          [
            ["Autoencoder family:", "b"],
            [
              " undercomplete, denoising, sparse, variational (VAE). VAE loss =",
              "",
            ],
            [
              " reconstruction loss + KL divergence (the ELBO), enabling sampling from a smooth",
              "",
            ],
            [" latent space.", ""],
          ],
          [
            ["GAN training:", "b"],
            [
              " generator G fools discriminator D; minimax game; issues are mode",
              "",
            ],
            [
              " collapse and unstable training; variants DCGAN, WGAN, StyleGAN, CycleGAN.",
              "",
            ],
          ],
          [
            ["Diffusion models:", "b"],
            [
              " learn to reverse a gradual noising process; generate by denoising",
              "",
            ],
            [" from random noise (basis of many image generators).", ""],
          ],
          [
            ["Transformer parts:", "b"],
            [
              " token + positional embeddings, multi-head self-attention, residual",
              "",
            ],
            [
              " connections, layer normalization, position-wise feed-forward network, masked",
              "",
            ],
            [
              " attention in decoders. Complexity of self-attention is O(n²) in sequence length.",
              "",
            ],
          ],
          [
            ["Graph neural networks:", "b"],
            [" message passing between neighbouring nodes; used for", ""],
            [" molecules, social networks, recommendations.", ""],
          ],
          [
            ["Practical training checklist:", "b"],
            [" normalize inputs, overfit a tiny batch first to test the", ""],
            [
              " code, monitor train vs validation loss, tune the learning rate first, use mixed precision",
              "",
            ],
            [" and GPUs, set random seeds.", ""],
          ],
        ],
      },
      {
        t: "code",
        x: "import torch, torch.nn as nn\nclass Net(nn.Module):\n    def __init__(self):\n        super().__init__()\n        self.fc = nn.Sequential(nn.Linear(20, 64), nn.ReLU(), nn.Linear(64, \n1))\n    def forward(self, x): return self.fc(x)\nmodel, loss_fn = Net(), nn.BCEWithLogitsLoss()\nopt = torch.optim.Adam(model.parameters(), lr=1e-3)\nfor xb, yb in loader:\n    opt.zero_grad()\n    loss = loss_fn(model(xb).squeeze(), yb)\n    loss.backward()\n    opt.step()",
      },
      { t: "h", lv: 3, x: "Computer Vision (extra)", pg: 75 },
      { t: "ul", i: [[["OpenCV basics:", "b"]]] },
      {
        t: "code",
        x: "import cv2\nimg = cv2.imread('photo.jpg')            # BGR order\ngray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)\nblur = cv2.GaussianBlur(gray, (5, 5), 0)\nedges = cv2.Canny(blur, 100, 200)",
      },
      {
        t: "ul",
        i: [
          [
            ["Convolution details:", "b"],
            [" same padding keeps size (P = (F - 1)/2 for stride 1); 1×1", ""],
            [
              " convolution changes channel count cheaply; dilated convolution widens the receptive",
              "",
            ],
            [
              " field; depthwise separable convolution cuts parameters (MobileNet); receptive field",
              "",
            ],
            [" grows with depth.", ""],
          ],
          [
            ["Detection details:", "b"],
            [" anchor boxes, bounding-box regression, ", ""],
            ["non-max suppression", "b"],
            [
              " (keep the highest-scoring box, drop overlaps above an IoU threshold), mAP = mean",
              "",
            ],
            [
              " over classes of average precision at IoU thresholds, Feature Pyramid Networks for",
              "",
            ],
            [" multi-scale objects, DETR (transformer-based detection).", ""],
          ],
          [
            ["Segmentation:", "b"],
            [
              " U-Net (encoder-decoder with skip connections, popular in medical",
              "",
            ],
            [
              " imaging), Dice and IoU losses, DeepLab (atrous convolutions).",
              "",
            ],
          ],
          [
            ["Face recognition:", "b"],
            [" embeddings compared by distance; ", ""],
            ["triplet loss", "b"],
            [" pulls anchor and", ""],
            [
              " positive together and pushes negatives away; FaceNet, ArcFace.",
              "",
            ],
          ],
          [
            ["Other tasks:", "b"],
            [
              " OCR (text detection plus recognition, e.g. Tesseract), pose estimation,",
              "",
            ],
            [
              " optical flow, video classification (3D CNN, two-stream), depth estimation, image",
              "",
            ],
            [
              " retrieval, super-resolution, anomaly detection in manufacturing.",
              "",
            ],
          ],
          [
            ["Modern vision:", "b"],
            [
              " Vision Transformer (patches as tokens), CLIP (joint image-text",
              "",
            ],
            [
              " embeddings, zero-shot classification), self-supervised pretraining (SimCLR, MAE),",
              "",
            ],
            [" foundation segmentation models.", ""],
          ],
          [["Augmentation in code:", "b"]],
        ],
      },
      {
        t: "code",
        x: "from torchvision import transforms\naug = transforms.Compose([\n    transforms.RandomResizedCrop(224), transforms.RandomHorizontalFlip(),\n    transforms.ColorJitter(0.2, 0.2, 0.2), transforms.ToTensor(),\n    transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225])])",
      },
      {
        t: "ul",
        i: [
          [
            ["Deployment issues:", "b"],
            [" model size and latency, quantization, ONNX/TensorRT, edge", ""],
            [" devices, domain shift, privacy, label cost.", ""],
          ],
        ],
      },
      {
        t: "h",
        lv: 3,
        x: "NLP and Natural Text Understanding (extra)",
        pg: 76,
      },
      {
        t: "ul",
        i: [
          [
            ["Tokenization detail:", "b"],
            [" BPE merges frequent character pairs; WordPiece (BERT) and", ""],
            [
              " SentencePiece/Unigram are similar; subwords handle rare words without out-of-",
              "",
            ],
            [" vocabulary failures.", ""],
          ],
          [
            ["Language models:", "b"],
            [" n-gram models estimate P(word | previous n-1 words) with", ""],
            [
              " smoothing (add-one, Kneser-Ney); perplexity = exp(average negative log-likelihood),",
              "",
            ],
            [
              " lower is better; neural LMs predict the next token with softmax.",
              "",
            ],
          ],
          [
            ["Sequence labelling:", "b"],
            [
              " BIO tagging for NER (B-PER, I-PER, O); models are CRF, BiLSTM-",
              "",
            ],
            [" CRF, BERT token classification.", ""],
          ],
          [
            ["Attention history:", "b"],
            [" seq2seq with attention removed the fixed-size bottleneck;", ""],
            [" Transformers use attention only.", ""],
          ],
          [
            ["Positional encoding:", "b"],
            [
              " sinusoidal or learned vectors added to embeddings so the model",
              "",
            ],
            [" knows word order; rotary embeddings in many modern models.", ""],
          ],
          [
            ["Large language models:", "b"],
            [" pretraining on huge text, instruction tuning, ", ""],
            ["RLHF", "b"],
            [
              " (reinforcement learning from human feedback) or preference optimization, ",
              "",
            ],
            ["LoRA", "b"],
            [
              " (low-rank adapters for cheap fine-tuning), context window limits, temperature and",
              "",
            ],
            [" top-p sampling control randomness.", ""],
          ],
          [
            ["RAG pipeline:", "b"],
            [
              " chunk documents → embed chunks → store in a vector database",
              "",
            ],
            [
              " (FAISS, Pinecone, Chroma) → embed the query → retrieve top-k by cosine similarity →",
              "",
            ],
            [
              " give them to the LLM as context → generate a grounded answer. It reduces",
              "",
            ],
            [" hallucination and keeps knowledge current.", ""],
          ],
          [
            ["Evaluation:", "b"],
            [
              " accuracy, F1, BLEU, ROUGE, METEOR, BERTScore, exact match, human",
              "",
            ],
            [" evaluation, LLM-as-judge with caution.", ""],
          ],
          [
            ["Common issues:", "b"],
            [
              " hallucination, bias, prompt injection, data privacy, long-context",
              "",
            ],
            [" degradation.", ""],
          ],
        ],
      },
      {
        t: "code",
        x: "from transformers import pipeline\nclf = pipeline('sentiment-analysis')\nprint(clf('The course was excellent'))\nimport spacy\nnlp = spacy.load('en_core_web_sm')\nprint([(e.text, e.label_) for e in nlp('Apple opened an office in \nDelhi').ents])",
      },
      { t: "ul", i: [[["Classic pipeline:", "b"]]] },
      {
        t: "code",
        x: "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.pipeline import make_pipeline\nclf = make_pipeline(TfidfVectorizer(ngram_range=(1, 2), \nstop_words='english'),\n                    LogisticRegression(max_iter=1000))\nclf.fit(train_texts, train_labels)",
      },
      { t: "h", lv: 3, x: "Time Series (extra)", pg: 77 },
      {
        t: "ul",
        i: [
          [
            ["Box-Jenkins steps:", "b"],
            [" check stationarity and difference → identify p and q from", ""],
            [" ACF/PACF (or AIC/BIC search with ", ""],
            ["auto_arima", "c"],
            [") → estimate → diagnose residuals", ""],
            [" (white noise, Ljung-Box) → forecast.", ""],
          ],
          [
            ["Seasonal differencing:", "b"],
            [
              " subtract the value one season back (lag 12 for monthly data).",
              "",
            ],
          ],
          [
            ["Feature-based forecasting:", "b"],
            [" lag features (t-1, t-7), rolling means, calendar features,", ""],
            [" holiday flags, then a gradient-boosted model; use ", ""],
            ["TimeSeriesSplit", "c"],
            [" for validation.", ""],
          ],
        ],
      },
      {
        t: "code",
        x: "from sklearn.model_selection import TimeSeriesSplit\nfor tr, te in TimeSeriesSplit(n_splits=5).split(X):\n    model.fit(X.iloc[tr], y.iloc[tr])\n    print(model.score(X.iloc[te], y.iloc[te]))",
      },
      {
        t: "ul",
        i: [
          [
            ["Prophet:", "b"],
            [
              " additive model of trend, yearly/weekly seasonality, holidays; robust to",
              "",
            ],
            [" missing data.", ""],
          ],
          [
            ["Forecast uncertainty:", "b"],
            [
              " prediction intervals; probabilistic forecasts (quantile loss).",
              "",
            ],
          ],
          [
            ["Other topics:", "b"],
            [
              " multivariate (VAR, Granger causality), cointegration, state-space",
              "",
            ],
            [
              " models and Kalman filters, anomaly detection (z-score on residuals, isolation forest),",
              "",
            ],
            [
              " change-point detection, intermittent demand (Croston), hierarchical forecasting",
              "",
            ],
            [
              " (reconciliation), hybrid models, resampling frequencies, handling missing timestamps",
              "",
            ],
            [" (interpolate, forward-fill).", ""],
          ],
          [
            ["Baselines to always beat:", "b"],
            [
              " naive (last value), seasonal naive (same period last cycle),",
              "",
            ],
            [" moving average.", ""],
          ],
        ],
      },
    ],
  },
  {
    id: "p35-block-6-additions-cloud-technology",
    title: "Block 6 Additions: Cloud Technology",
    group: "Supplement: Gap-Check Additions",
    blk: "6",
    items: [
      {
        t: "ul",
        i: [
          [
            ["Cloud-native ideas:", "b"],
            [" microservices (small independent services), APIs and API", ""],
            [
              " gateways, event-driven design (queues and topics: SQS, Pub/Sub, Kafka), stateless",
              "",
            ],
            [" services, twelve-factor app, service mesh.", ""],
          ],
          [
            ["Infrastructure as Code:", "b"],
            [
              " Terraform, CloudFormation, ARM/Bicep; declarative, version-",
              "",
            ],
            [" controlled, repeatable environments.", ""],
          ],
          [
            ["CI/CD:", "b"],
            [
              " build → test → package → deploy automatically (GitHub Actions, Jenkins,",
              "",
            ],
            [" GitLab CI); blue-green and canary releases.", ""],
          ],
          [
            ["Observability:", "b"],
            [
              " logs, metrics, traces; dashboards and alerts (CloudWatch, Prometheus,",
              "",
            ],
            [" Grafana, Azure Monitor).", ""],
          ],
          [
            ["Storage types:", "b"],
            [
              " object (S3), block (EBS, disks for VMs), file (EFS, NFS shares); lifecycle",
              "",
            ],
            [" policies move data to cheaper tiers.", ""],
          ],
          [
            ["Networking:", "b"],
            [
              " VPC, subnets (public/private), route tables, security groups vs network",
              "",
            ],
            [
              " ACLs, NAT gateway, VPN, load balancer types, DNS (Route 53), CDN (CloudFront).",
              "",
            ],
          ],
          [
            ['Migration (the "6 Rs"):', "b"],
            [" rehost, replatform, refactor, repurchase, retire, retain.", ""],
          ],
          [
            ["Well-architected pillars:", "b"],
            [" operational excellence, security, reliability, performance", ""],
            [" efficiency, cost optimization, sustainability.", ""],
          ],
          [
            ["FinOps and cost levers:", "b"],
            [" tagging for cost allocation, rightsizing, reserved/savings", ""],
            [
              " plans, spot instances for fault-tolerant jobs, budgets and alerts, data transfer (egress)",
              "",
            ],
            [" charges.", ""],
          ],
          [
            ["SLA, SLO, SLI:", "b"],
            [
              " agreement with customers, internal objective, measured indicator.",
              "",
            ],
            [
              " Availability of 99.9% allows about 8.8 hours of downtime per year; 99.99% about 53",
              "",
            ],
            [" minutes.", ""],
          ],
          [
            ["Multi-tenancy", "b"],
            [
              " (many customers sharing infrastructure with logical isolation); ",
              "",
            ],
            ["edge", "b"],
            [" ", ""],
            ["computing", "b"],
            [" (compute near users or devices to cut latency); ", ""],
            ["hybrid tools", "b"],
            [" (Azure Arc,", ""],
            [" AWS Outposts).", ""],
          ],
          [["Docker essentials:", "b"]],
        ],
      },
      {
        t: "code",
        x: 'FROM python:3.11-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY . .\nCMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "8000"]',
      },
      {
        t: "p",
        r: [
          ["Commands: ", ""],
          ["docker build -t myapp .", "c"],
          [", ", ""],
          ["docker run -p 8000:8000 myapp", "c"],
          [", ", ""],
          ["docker ps", "c"],
          [",", ""],
          [" ", ""],
          ["docker images", "c"],
          [", ", ""],
          ["docker logs", "c"],
          [".", ""],
        ],
      },
      {
        t: "ul",
        i: [
          [
            ["Kubernetes objects:", "b"],
            [" Pod (smallest unit), Deployment (desired replicas, rolling", ""],
            [
              " updates), Service (stable network endpoint), ConfigMap and Secret, Ingress,",
              "",
            ],
            [" Horizontal Pod Autoscaler, namespaces.", ""],
          ],
          [
            ["Serverless example:", "b"],
            [
              " an object upload event triggers a function that resizes the image",
              "",
            ],
            [" and writes a result; you pay only for execution time.", ""],
          ],
          [
            ["Cloud security extras:", "b"],
            [
              " encryption with managed keys (KMS), zero-trust model, multi-",
              "",
            ],
            [
              " factor authentication, secrets managers, WAF and DDoS protection, compliance",
              "",
            ],
            [" frameworks (ISO 27001, SOC 2, GDPR), logging for audits.", ""],
          ],
          [
            ["Cloud ML workflow (generic):", "b"],
            [" store data in object storage → prepare with managed", ""],
            [
              " notebooks or Spark → train on GPU instances → register the model → deploy to an",
              "",
            ],
            [
              " endpoint → monitor drift and cost. Managed examples: SageMaker, Azure ML, Vertex",
              "",
            ],
            [" AI.", ""],
          ],
          [
            ["Big data and streaming services:", "b"],
            [" Kafka/Kinesis/Event Hubs for streams,", ""],
            [
              " Spark/Dataflow for processing, warehouses (BigQuery, Redshift, Synapse,",
              "",
            ],
            [
              " Snowflake), data lake governance (catalogs, access control).",
              "",
            ],
          ],
        ],
      },
    ],
  },
  {
    id: "p36-block-1-q127-q142",
    title: "Block 1 (Q127-Q142)",
    group: "Extra Practice Questions for the Supplement (Q127-Q192)",
    blk: "1",
    items: [
      {
        t: "p",
        r: [
          ["Q127.", "b"],
          [" Convert binary 1011 to decimal.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" 1×8 + 0×4 + 1×2 + 1×1 = 11.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q128.", "b"],
          [" Write -5 in 4-bit two's complement.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" 5 = 0101 → invert 1010 → add 1 gives 1011.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q129.", "b"],
          [" What is wrong with ", ""],
          ["def add(x, items=[])", "c"],
          ["?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " The default list is created once and shared across calls, so values accumulate.",
            "",
          ],
          [" Use ", ""],
          ["items=None", "c"],
          [" and create a new list inside.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q130.", "b"],
          [" Compiler vs interpreter?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " A compiler translates the whole program before running (C/C++); an interpreter",
            "",
          ],
          [
            " executes statement by statement (Python compiles to bytecode, then interprets it).",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q131.", "b"],
          [" Dynamic programming vs greedy?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " DP solves overlapping subproblems and stores results to guarantee an optimal",
            "",
          ],
          [
            " answer; greedy takes the locally best choice each step and works only when that leads to",
            "",
          ],
          [" a global optimum (e.g. Huffman, Dijkstra).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q132.", "b"],
          [" Memoization vs tabulation?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Memoization is top-down recursion with a cache; tabulation is bottom-up filling",
            "",
          ],
          [" of a table iteratively.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q133.", "b"],
          [
            " Why does Dijkstra fail with negative edge weights, and what replaces it?",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " It assumes a settled node's distance is final, which negative edges can break.",
            "",
          ],
          [" Use Bellman-Ford (O(VE)).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q134.", "b"],
          [" Which two optimizations make union-find nearly O(1)?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" Union by rank (or size) and path compression.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q135.", "b"],
          [" Where is a trie useful?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Prefix searches, autocomplete, spell checking, and dictionary lookups; lookup",
            "",
          ],
          [" cost depends on word length, not dictionary size.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q136.", "b"],
          [
            " What is the maximum number of nodes in a binary tree of height 3 (root at height",
            "",
          ],
          [" 0)?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" 2⁴ - 1 = 15.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q137.", "b"],
          [
            " Give the complexity of (a) two nested loops each running n times, (b) a loop where i",
            "",
          ],
          [" doubles each step up to n.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" (a) O(n²); (b) O(log n).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q138.", "b"],
          [" When choose asyncio over threads?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " For many concurrent I/O-bound tasks (network calls) where a single-threaded",
            "",
          ],
          [
            " event loop avoids thread overhead and race conditions; CPU-bound work still needs",
            "",
          ],
          [" multiprocessing.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q139.", "b"],
          [' What does the "S" in SOLID stand for?', ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Single Responsibility: a class should have one reason to change.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q140.", "b"],
          [" What does ", ""],
          ["@pytest.mark.parametrize", "c"],
          [" do?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Runs one test function with several input-output sets, giving separate results",
            "",
          ],
          [" per case.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q141.", "b"],
          [" What does ", ""],
          ["arr.sum(axis=0)", "c"],
          [" do on a 2-D array?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" Sums down the rows, giving one total per column.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q142.", "b"],
          [" What is the shape of ", ""],
          ["(3,1) + (1,4)", "c"],
          [" under broadcasting?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" (3, 4).", ""],
        ],
      },
    ],
  },
  {
    id: "p37-block-2-q143-q152",
    title: "Block 2 (Q143-Q152)",
    group: "Extra Practice Questions for the Supplement (Q127-Q192)",
    blk: "2",
    items: [
      {
        t: "p",
        r: [
          ["Q143.", "b"],
          [" Write a query for the nth highest salary.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" ", ""],
          [
            "SELECT DISTINCT salary FROM (SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) r FROM employees) t WHERE r = n;",
            "c",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q144.", "b"],
          [" Write a 3-row moving average of ", ""],
          ["sales", "c"],
          [" by date.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" ", ""],
          [
            "AVG(sales) OVER (ORDER BY dt ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)",
            "c",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q145.", "b"],
          [" View vs materialized view?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " A view stores only the query and runs it each time; a materialized view stores the",
            "",
          ],
          [" result physically (faster reads, must be refreshed).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q146.", "b"],
          [" What is a trigger used for?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Automatic actions on insert/update/delete, such as audit logging or enforcing",
            "",
          ],
          [" rules; overuse hurts performance and clarity.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q147.", "b"],
          [" Name a Redis use case and the role of TTL.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" Caching or session storage; TTL (", ""],
          ["EXPIRE", "c"],
          [") automatically deletes keys after a set", ""],
          [" time.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q148.", "b"],
          [" Partition key vs clustering key in Cassandra?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " The partition key decides which node stores the data; the clustering key sorts",
            "",
          ],
          [" rows inside a partition.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q149.", "b"],
          [" What does R + W > N guarantee?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Read and write quorums overlap, so a read sees the latest acknowledged write",
            "",
          ],
          [" (strong consistency in quorum systems).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q150.", "b"],
          [" Transformations vs actions in Spark?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" Transformations (", ""],
          ["filter", "c"],
          [", ", ""],
          ["map", "c"],
          [") are lazy and build a plan; actions (", ""],
          ["count", "c"],
          [",", ""],
          [" ", ""],
          ["collect", "c"],
          [", ", ""],
          ["show", "c"],
          [") trigger execution.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q151.", "b"],
          [" ", ""],
          ["git fetch", "c"],
          [" vs ", ""],
          ["git pull", "c"],
          ["?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Fetch downloads remote changes without merging; pull = fetch + merge (or",
            "",
          ],
          [" rebase).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q152.", "b"],
          [" ", ""],
          ["git revert", "c"],
          [" vs ", ""],
          ["git reset", "c"],
          ["?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Revert adds a new commit that undoes a change (safe for shared history); reset",
            "",
          ],
          [" moves the branch pointer, rewriting history.", ""],
        ],
      },
    ],
  },
  {
    id: "p38-block-3-q153-q162",
    title: "Block 3 (Q153-Q162)",
    group: "Extra Practice Questions for the Supplement (Q127-Q192)",
    blk: "3",
    items: [
      {
        t: "p",
        r: [
          ["Q153.", "b"],
          [" P(exactly 3 heads in 5 fair tosses)?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" C(5,3)(0.5)⁵ = 10/32 = 0.3125.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q154.", "b"],
          [
            " What is special about the Poisson distribution's mean and variance?",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" They are equal, both λ.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q155.", "b"],
          [
            " You run 5 tests at α = 0.05. What is the Bonferroni threshold?",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" 0.05 / 5 = 0.01 per test.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q156.", "b"],
          [" What does Cohen's d tell you that a p-value does not?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " The size of the difference in standard-deviation units (practical importance),",
            "",
          ],
          [" independent of sample size.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q157.", "b"],
          [" What is Simpson's paradox?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " A trend appearing in several groups reverses or disappears when the groups are",
            "",
          ],
          [
            " combined, caused by a confounding variable and unequal group sizes.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q158.", "b"],
          [" What does a high VIF indicate?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Multicollinearity (predictors strongly related to each other), commonly flagged",
            "",
          ],
          [" above 5-10; it makes coefficients unstable.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q159.", "b"],
          [" What is bootstrapping?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Resampling the data with replacement many times to estimate the sampling",
            "",
          ],
          [
            " distribution of a statistic, giving confidence intervals without strong assumptions.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q160.", "b"],
          [" DAX measure vs calculated column?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " A measure is calculated at query time in the filter context; a calculated column is",
            "",
          ],
          [" computed per row and stored in the model.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q161.", "b"],
          [" Kimball vs Inmon?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Kimball: bottom-up dimensional data marts; Inmon: top-down normalized",
            "",
          ],
          [" enterprise warehouse feeding marts.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q162.", "b"],
          [
            " 50 of 1,000 customers left this month. Compute churn and retention.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" Churn = 50/1000 = 5%; retention = 95%.", ""],
        ],
      },
    ],
  },
  {
    id: "p39-block-4-q163-q171",
    title: "Block 4 (Q163-Q171)",
    group: "Extra Practice Questions for the Supplement (Q127-Q192)",
    blk: "4",
    items: [
      {
        t: "p",
        r: [
          ["Q163.", "b"],
          [" Normal equation vs gradient descent for linear regression?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " The normal equation solves directly but needs a matrix inverse (costly for many",
            "",
          ],
          [
            " features); gradient descent iterates and scales to large data.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q164.", "b"],
          [" Why is mini-batch gradient descent the standard?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " It balances the stability of batch descent with the speed and noise-assisted",
            "",
          ],
          [
            " escape of stochastic descent, and it uses GPU parallelism well.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q165.", "b"],
          [" Name the three DBSCAN point types.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" Core (at least ", ""],
          ["min_samples", "c"],
          [" neighbours within ", ""],
          ["eps", "c"],
          ["), border (within eps of a", ""],
          [
            " core point but too few neighbours itself), and noise (neither).",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q166.", "b"],
          [" How do you choose the number of PCA components?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Keep enough components to reach a target cumulative explained variance (such",
            "",
          ],
          [" as 95%) or look for the elbow in the scree plot.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q167.", "b"],
          [" What does γ do in the Q-learning update?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " The discount factor weighs future rewards against immediate ones; near 0 the",
            "",
          ],
          [" agent is short-sighted, near 1 it values long-term reward.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q168.", "b"],
          [" What does SHAP provide?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Per-prediction feature contributions based on Shapley values, which can be",
            "",
          ],
          [" aggregated into global importance.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q169.", "b"],
          [" What is training-serving skew?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Features computed differently in training and production, causing performance",
            "",
          ],
          [" drops; reduce with shared feature code or a feature store.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q170.", "b"],
          [" What is PSI used for?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Population Stability Index measures how much a variable's distribution has",
            "",
          ],
          [
            " shifted between two datasets; values above about 0.25 signal major drift.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q171.", "b"],
          [" Shadow vs canary deployment?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Shadow: the new model receives live traffic but its outputs are not used. Canary:",
            "",
          ],
          [
            " it serves a small share of real traffic whose results users see.",
            "",
          ],
        ],
      },
    ],
  },
  {
    id: "p40-block-5-q172-q184",
    title: "Block 5 (Q172-Q184)",
    group: "Extra Practice Questions for the Supplement (Q127-Q192)",
    blk: "5",
    items: [
      {
        t: "p",
        r: [
          ["Q172.", "b"],
          [
            " How many parameters in a dense layer from 20 inputs to 64 units?",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" 20×64 + 64 = 1,344.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q173.", "b"],
          [" Xavier vs He initialization?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Xavier suits tanh/sigmoid (variance about 2/(n_in + n_out)); He suits ReLU",
            "",
          ],
          [" (variance about 2/n_in).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q174.", "b"],
          [" What are the two terms of the VAE loss?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Reconstruction loss plus the KL divergence between the learned latent",
            "",
          ],
          [" distribution and a prior (ELBO).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q175.", "b"],
          [" What is mode collapse in GANs?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " The generator produces a narrow set of outputs that fool the discriminator,",
            "",
          ],
          [" losing diversity.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q176.", "b"],
          [" What does non-max suppression do?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Among overlapping detections, it keeps the highest-confidence box and",
            "",
          ],
          [" removes others whose IoU with it exceeds a threshold.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q177.", "b"],
          [" How does triplet loss work?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " It trains embeddings so an anchor is closer to a positive (same identity) than to a",
            "",
          ],
          [" negative by at least a margin.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q178.", "b"],
          [" List the RAG steps.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Chunk and embed documents → store in a vector database → embed the query →",
            "",
          ],
          [
            " retrieve top-k similar chunks → add them to the prompt → generate the answer.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q179.", "b"],
          [" What is LoRA?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Parameter-efficient fine-tuning that freezes the base model and trains small low-",
            "",
          ],
          [" rank matrices added to certain weights.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q180.", "b"],
          [" What does lower perplexity mean?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " The language model assigns higher probability to the actual text, i.e. it predicts",
            "",
          ],
          [" better.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q181.", "b"],
          [" How does byte-pair encoding build a vocabulary?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Start from characters and repeatedly merge the most frequent adjacent pair into",
            "",
          ],
          [" a new token until a target vocabulary size is reached.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q182.", "b"],
          [" Why include a seasonal-naive baseline?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            ' If a complex forecasting model cannot beat "same value as last season", it adds',
            "",
          ],
          [" no real value.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q183.", "b"],
          [" List the Box-Jenkins steps.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Make the series stationary → identify p, q (ACF/PACF or AIC) → estimate",
            "",
          ],
          [" parameters → check residuals for white noise → forecast.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q184.", "b"],
          [" Why use ", ""],
          ["TimeSeriesSplit", "c"],
          ["?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Each fold trains on the past and validates on the future, preserving time order",
            "",
          ],
          [" and avoiding leakage.", ""],
        ],
      },
    ],
  },
  {
    id: "p41-block-6-q185-q192",
    title: "Block 6 (Q185-Q192)",
    group: "Extra Practice Questions for the Supplement (Q127-Q192)",
    blk: "6",
    items: [
      {
        t: "p",
        r: [
          ["Q185.", "b"],
          [" How much downtime per year does 99.9% availability allow?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" 0.1% of 8,760 hours ≈ 8.76 hours.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q186.", "b"],
          [" SLA vs SLO vs SLI?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " SLA is the contractual promise (with penalties), SLO is the internal target, SLI is",
            "",
          ],
          [" the measured indicator (e.g. request success rate).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q187.", "b"],
          [" Security group vs network ACL (AWS)?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Security groups are stateful and attach to instances; network ACLs are stateless",
            "",
          ],
          [
            " and apply at the subnet level with explicit allow and deny rules in both directions.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q188.", "b"],
          [' Name the "6 Rs" of cloud migration.', ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" Rehost, replatform, refactor, repurchase, retire, retain.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q189.", "b"],
          [" What does a Dockerfile do?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " It lists the steps (base image, dependencies, code, start command) to build a",
            "",
          ],
          [
            " reproducible container image; each instruction creates a cached layer.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q190.", "b"],
          [" Pod vs Deployment in Kubernetes?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " A pod is the smallest runnable unit (one or more containers); a Deployment",
            "",
          ],
          [
            " manages a set of identical pods, handling replicas, rolling updates, and restarts.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q191.", "b"],
          [" When are spot instances appropriate?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Fault-tolerant, interruptible work (batch jobs, training with checkpoints) at large",
            "",
          ],
          [" discounts; not for critical always-on services.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q192.", "b"],
          [" What is a zero-trust security model?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " No implicit trust from network location; every request is authenticated,",
            "",
          ],
          [" authorized, and verified continuously, with least privilege.", ""],
        ],
      },
    ],
  },
  {
    id: "p42-one-page-formula-and-fact-sheet",
    title: "One-Page Formula And Fact Sheet",
    group: "One-Page Formula and Fact Sheet",
    blk: null,
    items: [
      {
        t: "table",
        rows: [
          [[["Area", ""]], [["Item", ""]], [["Formula / fact", ""]]],
          [
            [["Stats", ""]],
            [["Sample variance", ""]],
            [["Σ(x - x̄)² / (n - 1)", ""]],
          ],
          [[["Stats", ""]], [["Standard error of mean", ""]], [["s / √n", ""]]],
          [[["Stats", ""]], [["z-score", ""]], [["(x - μ) / σ", ""]]],
          [
            [["Stats", ""]],
            [["Bayes", ""]],
            [["P(A|B) = P(B|A)P(A) / P(B)", ""]],
          ],
          [
            [["Stats", ""]],
            [["Binomial", ""]],
            [["C(n,k) pᵏ (1-p)ⁿ⁻ᵏ; mean np", ""]],
          ],
          [
            [["Stats", ""]],
            [["Poisson", ""]],
            [["P(k) = e⁻λ λᵏ / k!; mean = variance = λ", ""]],
          ],
          [
            [["Stats", ""]],
            [["Correlation", ""]],
            [["r = cov(X,Y) / (sₓ sᵧ)", ""]],
          ],
          [
            [["Stats", ""]],
            [["Regression", ""]],
            [["β₁ = cov(X,Y) / var(X); R² = 1 - SSE/SST", ""]],
          ],
          [[["ML", ""]], [["Sigmoid", ""]], [["1 / (1 + e⁻ᶻ)", ""]]],
          [
            [["ML", ""]],
            [["Entropy / Gini", ""]],
            [["-Σp log₂p / 1 - Σp²", ""]],
          ],
          [
            [["ML", ""]],
            [["Precision / Recall", ""]],
            [["TP/(TP+FP) / TP/(TP+FN)", ""]],
          ],
          [[["ML", ""]], [["F1", ""]], [["2PR / (P + R)", ""]]],
          [[["ML", ""]], [["Accuracy", ""]], [["(TP+TN) / total", ""]]],
          [[["ML", ""]], [["Ridge / Lasso", ""]], [["+ λΣw² / + λΣ|w|", ""]]],
          [[["ML", ""]], [["Gradient descent", ""]], [["θ := θ - α∇J", ""]]],
          [[["DL", ""]], [["Softmax", ""]], [["eᶻᵢ / Σeᶻⱼ", ""]]],
          [[["DL", ""]], [["Attention", ""]], [["softmax(QKᵀ/√dₖ)V", ""]]],
          [[["DL", ""]], [["Conv output", ""]], [["(W - F + 2P)/S + 1", ""]]],
          [
            [["DL", ""]],
            [["Conv params", ""]],
            [["(F×F×C_in + 1) × C_out", ""]],
          ],
          [
            [["DL", ""]],
            [["Dense params", ""]],
            [["n_in × n_out + n_out", ""]],
          ],
          [
            [["CV", ""]],
            [["IoU", ""]],
            [["Area of overlap / Area of union", ""]],
          ],
          [[["NLP", ""]], [["TF-IDF", ""]], [["TF × log(N / DF)", ""]]],
          [
            [["NLP", ""]],
            [["Perplexity", ""]],
            [["exp(-(1/N) Σ log P(wᵢ))", ""]],
          ],
          [
            [["TS", ""]],
            [["ARIMA(p,d,q)", ""]],
            [["AR order, differencing, MA order", ""]],
          ],
          [[["TS", ""]], [["MAPE", ""]], [["(100/n) Σ |y - ŷ| / |y|", ""]]],
          [
            [["DS", ""]],
            [["Binary search", ""]],
            [["O(log n), needs sorted data", ""]],
          ],
          [
            [["DS", ""]],
            [["Merge / Quick / Heap sort", ""]],
            [["O(n log n); quick worst O(n²)", ""]],
          ],
          [
            [["DB", ""]],
            [["ACID", ""]],
            [["Atomicity, Consistency, Isolation, Durability", ""]],
          ],
          [
            [["DB", ""]],
            [["CAP", ""]],
            [["Pick two of C, A, P (P is unavoidable)", ""]],
          ],
          [
            [["Cloud", ""]],
            [["Service models", ""]],
            [["IaaS, PaaS, SaaS, FaaS", ""]],
          ],
          [
            [["Cloud", ""]],
            [["Availability 99.9%", ""]],
            [["about 8.76 hours downtime per year", ""]],
          ],
        ],
      },
    ],
  },
  {
    id: "p43-mini-project-ideas-to-practise-and-to-",
    title:
      "Mini-Project Ideas (To Practise And To Talk About In Viva Or Interviews)",
    group:
      "Mini-Project Ideas (To Practise and To Talk About In Viva Or Interviews)",
    blk: null,
    items: [
      {
        t: "p",
        r: [
          ["1. ", ""],
          ["SQL analytics project:", "b"],
          [
            " design a retail database, load sample data, answer 15 business",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          [
            "questions with joins and window functions, then build a Power BI dashboard on a star",
            "",
          ],
          [" schema.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["2. ", ""],
          ["Churn prediction pipeline:", "b"],
          [" EDA, Scikit-learn Pipeline with imputation and encoding,", ""],
        ],
      },
      {
        t: "p",
        r: [
          [
            "random forest versus XGBoost, SHAP explanations, a FastAPI endpoint, and a Docker",
            "",
          ],
          [" image.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["3. ", ""],
          ["Image classifier with transfer learning:", "b"],
          [" fine-tune ResNet or MobileNet on a small", ""],
        ],
      },
      {
        t: "p",
        r: [
          [
            "custom dataset with augmentation and report a confusion matrix.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["4. ", ""],
          ["Sentiment and topic analysis:", "b"],
          [" TF-IDF baseline versus fine-tuned BERT on product", ""],
        ],
      },
      { t: "p", r: [["reviews, plus topic modelling with LDA.", ""]] },
      {
        t: "p",
        r: [
          ["5. ", ""],
          ["Sales forecasting:", "b"],
          [
            " compare seasonal naive, Holt-Winters, SARIMA, and an LSTM using",
            "",
          ],
        ],
      },
      { t: "p", r: [["walk-forward validation.", ""]] },
      {
        t: "p",
        r: [
          ["6. ", ""],
          ["Document question answering with RAG:", "b"],
          [" chunk and embed PDFs, use a vector store,", ""],
        ],
      },
      { t: "p", r: [["and evaluate answer quality.", ""]] },
      {
        t: "p",
        r: [
          ["7. ", ""],
          ["NoSQL application:", "b"],
          [" store product reviews in MongoDB, run aggregation pipelines,", ""],
        ],
      },
      { t: "p", r: [["and cache hot queries in Redis.", ""]] },
      {
        t: "p",
        r: [
          ["8. ", ""],
          ["Cloud deployment:", "b"],
          [
            " containerize one of the models above and deploy it on a free-tier",
            "",
          ],
        ],
      },
      { t: "p", r: [["cloud service with logging and a cost alert.", ""]] },
    ],
  },
  {
    id: "p44-final-checklist-before-exams",
    title: "Final Checklist Before Exams",
    group: "Final Checklist Before Exams",
    blk: null,
    items: [
      {
        t: "p",
        r: [
          [
            "I can write from memory: stack, queue, linked list, BST, BFS, DFS, binary search, merge",
            "",
          ],
          [" sort.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["I can write 10 SQL queries without help (joins, ", ""],
          ["GROUP BY", "c"],
          [" /", ""],
          ["HAVING", "c"],
          [", window functions,", ""],
          [" CTE, correlated subquery).", ""],
        ],
      },
      {
        t: "p",
        r: [
          [
            "I can pick the right hypothesis test for a scenario and explain the result.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          [
            "I can compute precision, recall, F1, and ROC concepts from a confusion matrix.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          [
            "I can explain bagging vs boosting, L1 vs L2, and the bias-variance trade-off in plain",
            "",
          ],
          [" words.", ""],
        ],
      },
      {
        t: "p",
        r: [
          [
            "I can draw a CNN, an LSTM cell, a Transformer block, and a star schema.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [["I can explain stationarity, ACF/PACF, and ARIMA orders.", ""]],
      },
      {
        t: "p",
        r: [
          [
            "I can describe a full ML pipeline from raw data to monitored deployment.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          [
            "I can explain IaaS/PaaS/SaaS, containers vs VMs, and the shared responsibility model.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          [
            "I have completed at least one past paper per subject under timed conditions.",
            "",
          ],
        ],
      },
    ],
  },
  {
    id: "p45-part-a-data-structures-and-algorithms-",
    title: "Part A: Data Structures and Algorithms (DSA) Made Easier",
    group: "Hard-Topic Deep Dives",
    blk: null,
    items: [
      {
        t: "p",
        r: [
          [
            "Added for the areas you found hardest: Data Structures and Algorithms, Hugging Face,",
            "",
          ],
          [
            " LangChain, and Cloud. Each part explains the idea simply, walks through worked examples",
            "",
          ],
          [
            " step by step, then lists common mistakes and practice. Extra questions are at the end",
            "",
          ],
          [" (Q193 onward).", ""],
        ],
      },
      { t: "h", lv: 2, x: "A.1 The Mindset: Pattern Recognition", pg: 89 },
      {
        t: "p",
        r: [
          [
            "Most DSA problems are one of a few patterns. Instead of memorising solutions, read the",
            "",
          ],
          [" clues in the problem and match a pattern.", ""],
        ],
      },
      {
        t: "table",
        rows: [
          [[["Clue in the problem", ""]], [["Try this", ""]]],
          [
            [["Sorted array, find a target or boundary", ""]],
            [["Binary search", ""]],
          ],
          [
            [
              ["Pair or triple with a sum, or compare from both", ""],
              [" ends", ""],
            ],
            [["Two pointers", ""]],
          ],
          [
            [
              ["Longest or shortest subarray or substring with a", ""],
              [" condition", ""],
            ],
            [["Sliding window", ""]],
          ],
          [
            [["Count occurrences, find duplicates, fast lookup", ""]],
            [["Hash map or set", ""]],
          ],
          [
            [
              ["Most recent first (brackets, undo, nested", ""],
              [" structure)", ""],
            ],
            [["Stack", ""]],
          ],
          [
            [["Level by level, shortest path with equal edge cost", ""]],
            [["BFS with a queue", ""]],
          ],
          [
            [["Explore all paths, connected components, cycles", ""]],
            [["DFS", ""]],
          ],
          [
            [["Weighted shortest path (no negative edges)", ""]],
            [["Dijkstra with a heap", ""]],
          ],
          [[["Top k, repeatedly need min or max", ""]], [["Heap", ""]]],
          [
            [
              ["Choices with overlapping subproblems", ""],
              [" (min/max/count ways)", ""],
            ],
            [["Dynamic programming", ""]],
          ],
          [
            [["Generate all combinations or permutations", ""]],
            [["Backtracking", ""]],
          ],
          [[["Prefix lookups for words", ""]], [["Trie", ""]]],
          [
            [['Groups merging, "are these connected"', ""]],
            [["Union-find", ""]],
          ],
        ],
      },
      { t: "h", lv: 4, x: "Five-step method for any problem:", pg: 89 },
      {
        t: "p",
        r: [["1. Restate the problem and input limits in your own words.", ""]],
      },
      { t: "p", r: [["2. Work a tiny example by hand.", ""]] },
      {
        t: "p",
        r: [["3. Write the brute-force idea and its complexity.", ""]],
      },
      {
        t: "p",
        r: [
          [
            "4. Spot the bottleneck, then pick the pattern that removes it.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          [
            "5. Code it, then test with empty input, one element, duplicates, and the largest case.",
            "",
          ],
        ],
      },
      { t: "h", lv: 2, x: "A.2 Recursion, Step by Step", pg: 90 },
      {
        t: "p",
        r: [
          ["Every recursive function needs a ", ""],
          ["base case", "b"],
          [" (stop) and a ", ""],
          ["recursive step", "b"],
          [" that moves", ""],
          [" toward the base case.", ""],
        ],
      },
      {
        t: "code",
        x: "def fact(n):\n    if n <= 1:          # base case\n        return 1\n    return n * fact(n - 1)   # smaller problem",
      },
      {
        t: "p",
        r: [
          ["Call stack for fact(3):", "b"],
          [
            " fact(3) waits for fact(2), which waits for fact(1) = 1. Then 2×1 = 2,",
            "",
          ],
          [" then 3×2 = 6. Stack depth is n, so space is O(n).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Why naive Fibonacci is slow:", "b"],
          [" ", ""],
          ["fib(n) = fib(n-1) + fib(n-2)", "c"],
          [" recomputes the same", ""],
          [
            " values. For fib(4) the number of calls is 9 (T(n) = 1 + T(n-1) + T(n-2) with T(0) = T(1) = 1, so",
            "",
          ],
          [
            " T(2)=3, T(3)=5, T(4)=9). Time grows about 2ⁿ. Caching fixes it:",
            "",
          ],
        ],
      },
      {
        t: "code",
        x: "from functools import lru_cache\n@lru_cache(None)\ndef fib(n):\n    return n if n < 2 else fib(n-1) + fib(n-2)   # O(n) time",
      },
      {
        t: "p",
        r: [
          ["Tip:", "b"],
          [
            " to understand recursion, trust that the smaller call works and only check the base",
            "",
          ],
          [" case and the combine step.", ""],
        ],
      },
      { t: "h", lv: 2, x: "A.3 Linked Lists: Pointer Tracing", pg: 90 },
      { t: "h", lv: 4, x: "Reverse a singly linked list", pg: 90 },
      {
        t: "code",
        x: "def reverse(head):\n    prev, cur = None, head\n    while cur:\n        nxt = cur.next      # 1. save next\n        cur.next = prev     # 2. flip pointer\n        prev = cur          # 3. move prev forward\n        cur = nxt           # 4. move cur forward\n    return prev",
      },
      { t: "h", lv: 4, x: "Trace for 1 → 2 → 3:", pg: 91 },
      {
        t: "table",
        rows: [
          [
            [["Step", ""]],
            [["cur", ""]],
            [["nxt", ""]],
            [["After flip", ""]],
            [["prev", ""]],
          ],
          [
            [["1", ""]],
            [["1", ""]],
            [["2", ""]],
            [["1 → None", ""]],
            [["1", ""]],
          ],
          [[["2", ""]], [["2", ""]], [["3", ""]], [["2 → 1", ""]], [["2", ""]]],
          [
            [["3", ""]],
            [["3", ""]],
            [["None", ""]],
            [["3 → 2", ""]],
            [["3", ""]],
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Result: 3 → 2 → 1. Always save ", ""],
          ["next", "c"],
          [" before changing a pointer, or you lose the rest of the", ""],
          [" list.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Detect a cycle (fast and slow pointers):", "b"],
          [" move ", ""],
          ["slow", "c"],
          [" one step and ", ""],
          ["fast", "c"],
          [" two steps; if they", ""],
          [" ever meet there is a cycle; if ", ""],
          ["fast", "c"],
          [" reaches None there is not. ", ""],
          ["Find the middle:", "b"],
          [" when", ""],
          [" ", ""],
          ["fast", "c"],
          [" reaches the end, ", ""],
          ["slow", "c"],
          [" is at the middle. ", ""],
          ["Delete a node:", "b"],
          [" link the previous node to the", ""],
          [" node after the target.", ""],
        ],
      },
      { t: "h", lv: 2, x: "A.4 Stacks and Queues in Practice", pg: 91 },
      {
        t: "p",
        r: [
          ["Balanced brackets:", "b"],
          [
            " push opening brackets; on a closing bracket, pop and check the",
            "",
          ],
          [" match; valid only if the stack is empty at the end.", ""],
        ],
      },
      {
        t: "code",
        x: "def balanced(s):\n    pairs = {')': '(', ']': '[', '}': '{'}\n    st = []\n    for ch in s:\n        if ch in '([{':\n            st.append(ch)\n        elif ch in pairs:\n            if not st or st.pop() != pairs[ch]:\n                return False\n    return not st",
      },
      {
        t: "p",
        r: [
          ["Postfix evaluation:", "b"],
          [
            " scan tokens; push numbers; on an operator pop two values, apply it,",
            "",
          ],
          [" push the result. For ", ""],
          ["2 3 4 * +", "c"],
          [": push 2, 3, 4 → ", ""],
          ["*", "c"],
          [" gives 12 → push → ", ""],
          ["+", "c"],
          [" gives 2 + 12 = 14.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Queue use:", "b"],
          [" BFS, task scheduling, buffering. Use ", ""],
          ["collections.deque", "c"],
          [" (O(1) at both ends);", ""],
          [" avoid ", ""],
          ["list.pop(0)", "c"],
          [" (O(n)).", ""],
        ],
      },
      { t: "h", lv: 2, x: "A.5 Binary Search Trees and AVL Rotations", pg: 92 },
      {
        t: "p",
        r: [
          ["Insert order 50, 30, 70, 20, 40, 60, 80", "b"],
          [" builds this BST:", ""],
        ],
      },
      {
        t: "code",
        x: "        50\n      /    \\\n    30      70\n   /  \\    /  \\\n  20  40  60  80",
      },
      {
        t: "p",
        r: [
          [
            "Inorder: 20 30 40 50 60 70 80 (sorted). Preorder: 50 30 20 40 70 60 80. Postorder: 20 40 30",
            "",
          ],
          [" 60 80 70 50. Level order: 50 30 70 20 40 60 80.", ""],
        ],
      },
      { t: "h", lv: 4, x: "Deleting from a BST (three cases):", pg: 92 },
      {
        t: "p",
        r: [
          ["1. ", ""],
          ["Leaf:", "b"],
          [" remove it.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["2. ", ""],
          ["One child:", "b"],
          [" replace the node with its child.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["3. ", ""],
          ["Two children:", "b"],
          [" replace the value with the ", ""],
          ["inorder successor", "b"],
          [" (smallest in the right", ""],
        ],
      },
      {
        t: "p",
        r: [
          [
            "subtree) and delete that successor. Deleting 50 above: successor is 60, so 60",
            "",
          ],
          [" becomes the root and the old 60 node is removed.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Why balance matters:", "b"],
          [
            " inserting 10, 20, 30, 40 in order makes a chain, so search becomes",
            "",
          ],
          [
            " O(n). AVL trees keep balance factor (height of left minus height of right) within -1, 0, +1.",
            "",
          ],
        ],
      },
      { t: "h", lv: 4, x: "The four rotation cases", pg: 92 },
      {
        t: "table",
        rows: [
          [[["Case", ""]], [["Meaning", ""]], [["Fix", ""]]],
          [
            [["LL", ""]],
            [["Inserted into left child's left", ""]],
            [["Single right rotation", ""]],
          ],
          [
            [["RR", ""]],
            [["Inserted into right child's right", ""]],
            [["Single left rotation", ""]],
          ],
          [
            [["LR", ""]],
            [["Inserted into left child's right", ""]],
            [["Left rotation on child, then right rotation", ""]],
          ],
          [
            [["RL", ""]],
            [["Inserted into right child's left", ""]],
            [["Right rotation on child, then left rotation", ""]],
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Example (RR):", "b"],
          [
            " insert 10, 20, 30. Node 10 becomes unbalanced (right-right). Left rotation",
            "",
          ],
          [" makes 20 the root with 10 on the left and 30 on the right.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Example (LR):", "b"],
          [
            " insert 30, 10, 20. Node 30 is unbalanced and the imbalance sits at its left",
            "",
          ],
          [
            " child's right. Rotate left at 10 (20 moves up), then right at 30. Result: 20 root, 10 left, 30",
            "",
          ],
          [" right.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Memory trick:", "b"],
          [
            " name the case by the path from the unbalanced node to the new key; a",
            "",
          ],
          [" straight path needs one rotation, a bent path needs two.", ""],
        ],
      },
      { t: "h", lv: 2, x: "A.6 Heaps", pg: 93 },
      {
        t: "p",
        r: [
          [
            "A heap is a complete binary tree stored in an array. For index i (0-based): parent = (i - 1) //",
            "",
          ],
          [" 2, left child = 2i + 1, right child = 2i + 2. ", ""],
          ["Min-heap:", "b"],
          [" parent is not larger than children.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Build a min-heap by inserting 5, 3, 8, 1, 2", "b"],
          [" (append at the end, then swap upward while", ""],
          [" smaller than the parent):", ""],
        ],
      },
      {
        t: "ul",
        i: [
          [["Insert 5 → [5]", ""]],
          [["Insert 3 → [3, 5]", ""]],
          [["Insert 8 → [3, 5, 8]", ""]],
          [
            [
              "Insert 1 → [3, 5, 8, 1] → swap with 5 → [3, 1, 8, 5] → swap with 3 → [1, 3, 8, 5]",
              "",
            ],
          ],
          [["Insert 2 → [1, 3, 8, 5, 2] → swap with 3 → [1, 2, 8, 5, 3]", ""]],
        ],
      },
      {
        t: "p",
        r: [
          ["Extract min:", "b"],
          [
            " remove the root, move the last element to the root, then sift down by",
            "",
          ],
          [
            " swapping with the smaller child. Insert and extract are O(log n); peek is O(1); building a",
            "",
          ],
          [" heap from n items with heapify is O(n).", ""],
        ],
      },
      {
        t: "code",
        x: "import heapq\nh = []\nfor x in [5, 3, 8, 1, 2]:\n    heapq.heappush(h, x)\nprint(heapq.heappop(h))    # 1\n# k largest: heapq.nlargest(k, data) ; max-heap trick: push -x",
      },
      { t: "h", lv: 2, x: "A.7 Graph Traversal and Shortest Paths", pg: 94 },
      {
        t: "p",
        r: [
          [
            "Sample directed graph: A → B, C; B → D; C → D, E; D → F; E → F.",
            "",
          ],
        ],
      },
      {
        t: "ul",
        i: [
          [
            ["BFS from A", "b"],
            [" (queue): A, B, C, D, E, F (level by level).", ""],
          ],
          [
            ["DFS from A", "b"],
            [" (go deep first, adjacency order): A, B, D, F, C, E.", ""],
          ],
        ],
      },
      {
        t: "code",
        x: "def dfs(g, u, seen=None):\n    seen = seen or set()\n    seen.add(u)\n    for v in g[u]:\n        if v not in seen:\n            dfs(g, v, seen)\n    return seen",
      },
      {
        t: "p",
        r: [
          ["Dijkstra by hand.", "b"],
          [
            " Undirected edges: A-B = 4, A-C = 1, C-B = 2, B-D = 1, C-D = 5. Start at A.",
            "",
          ],
        ],
      },
      {
        t: "table",
        rows: [
          [
            [["Step", ""]],
            [["Pick (smallest unvisited)", ""]],
            [["dist A", ""]],
            [["dist B", ""]],
            [["dist C", ""]],
            [["dist D", ""]],
          ],
          [
            [["Start", ""]],
            [["A (0)", ""]],
            [["0", ""]],
            [["∞", ""]],
            [["∞", ""]],
            [["∞", ""]],
          ],
          [
            [["1", ""]],
            [["A", ""]],
            [["0", ""]],
            [["4", ""]],
            [["1", ""]],
            [["∞", ""]],
          ],
          [
            [["2", ""]],
            [["C (1)", ""]],
            [["0", ""]],
            [["min(4, 1+2) = 3", ""]],
            [["1", ""]],
            [["1+5 = 6", ""]],
          ],
          [
            [["3", ""]],
            [["B (3)", ""]],
            [["0", ""]],
            [["3", ""]],
            [["1", ""]],
            [["min(6, 3+1) = 4", ""]],
          ],
          [
            [["4", ""]],
            [["D (4)", ""]],
            [["0", ""]],
            [["3", ""]],
            [["1", ""]],
            [["4", ""]],
          ],
        ],
      },
      {
        t: "p",
        r: [
          [
            "Final distances: A 0, C 1, B 3, D 4. The path to D is A → C → B → D.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Topological sort", "b"],
          [
            " (order tasks so prerequisites come first): repeatedly remove nodes with",
            "",
          ],
          [
            " in-degree 0 (Kahn's algorithm); if some nodes remain, there is a cycle.",
            "",
          ],
        ],
      },
      { t: "h", lv: 2, x: "A.8 Sorting: Merge Sort Trace", pg: 95 },
      {
        t: "p",
        r: [
          [
            "Sort [38, 27, 43, 3]: split into [38, 27] and [43, 3]; split again into singles; merge pairs into",
            "",
          ],
          [
            " [27, 38] and [3, 43]; merge those by comparing fronts: 3, then 27, then 38, then 43 → [3, 27,",
            "",
          ],
          [" 38, 43].", ""],
        ],
      },
      {
        t: "code",
        x: "def merge_sort(a):\n    if len(a) <= 1:\n        return a\n    mid = len(a) // 2\n    L, R = merge_sort(a[:mid]), merge_sort(a[mid:])\n    out, i, j = [], 0, 0\n    while i < len(L) and j < len(R):\n        if L[i] <= R[j]: out.append(L[i]); i += 1\n        else:            out.append(R[j]); j += 1\n    return out + L[i:] + R[j:]",
      },
      {
        t: "p",
        r: [
          [
            "Recursion depth is log n and each level does O(n) work, giving O(n log n) time and O(n)",
            "",
          ],
          [" extra space. Using ", ""],
          ["<=", "c"],
          [" keeps equal elements in order (stable).", ""],
        ],
      },
      { t: "h", lv: 2, x: "A.9 Dynamic Programming Without Fear", pg: 95 },
      {
        t: "p",
        r: [
          ["Recipe:", "b"],
          [" (1) define what ", ""],
          ["dp[i]", "c"],
          [" means, (2) write the recurrence, (3) set base cases, (4)", ""],
          [" choose the fill order, (5) read the answer.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Example: minimum coins.", "b"],
          [" Coins [1, 3, 4], amount 6. Let ", ""],
          ["dp[a]", "c"],
          [" be the fewest coins to", ""],
          [" make a. Recurrence: ", ""],
          ["dp[a] = 1 + min(dp[a - c])", "c"],
          [" over coins c ≤ a. Base ", ""],
          ["dp[0] = 0", "c"],
          [".", ""],
        ],
      },
      {
        t: "table",
        rows: [
          [
            [["a", ""]],
            [["0", ""]],
            [["1", ""]],
            [["2", ""]],
            [["3", ""]],
            [["4", ""]],
            [["5", ""]],
            [["6", ""]],
          ],
          [
            [["dp[a]", ""]],
            [["0", ""]],
            [["1", ""]],
            [["2", ""]],
            [["1", ""]],
            [["1", ""]],
            [["2", ""]],
            [["2", ""]],
          ],
        ],
      },
      {
        t: "p",
        r: [
          [
            "Answer: 2 coins (3 + 3). A greedy choice (take 4 first) would give 4 + 1 + 1 = 3 coins, which",
            "",
          ],
          [" shows why greedy fails here and DP is needed.", ""],
        ],
      },
      {
        t: "code",
        x: "def min_coins(coins, amount):\n    INF = float('inf')\n    dp = [0] + [INF] * amount\n    for a in range(1, amount + 1):\n        for c in coins:\n            if c <= a:\n                dp[a] = min(dp[a], dp[a - c] + 1)\n    return dp[amount] if dp[amount] != INF else -1",
      },
      {
        t: "p",
        r: [
          ["Longest common subsequence (LCS):", "b"],
          [" ", ""],
          ["dp[i][j]", "c"],
          [" = LCS length of the first i letters of X", ""],
          [" and first j of Y. If the letters match, ", ""],
          ["dp[i][j] = dp[i-1][j-1] + 1", "c"],
          ["; otherwise ", ""],
          ["max(dp[i- 1][j], dp[i][j-1])", "c"],
          [". Time and space O(mn).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["0/1 knapsack:", "b"],
          [" ", ""],
          ["dp[w]", "c"],
          [" = best value with capacity w; loop items, and loop capacity", ""],
          [" downward so each item is used once: ", ""],
          ["dp[w] = max(dp[w], dp[w - wt] + val)", "c"],
          [".", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Spotting DP:", "b"],
          [
            " the question asks for a count, min, max, or yes/no over choices, and a brute-",
            "",
          ],
          [" force recursion repeats the same sub-calls.", ""],
        ],
      },
      { t: "h", lv: 2, x: "A.10 Two Pointers and Sliding Window", pg: 96 },
      {
        t: "code",
        x: "# Two-sum in a sorted array\ndef two_sum_sorted(a, target):\n    i, j = 0, len(a) - 1\n    while i < j:\n        s = a[i] + a[j]\n        if s == target: return i, j\n        i, j = (i + 1, j) if s < target else (i, j - 1)\n    return None\n# Max sum of any k consecutive elements\ndef max_window(a, k):\n    cur = best = sum(a[:k])\n    for i in range(k, len(a)):\n        cur += a[i] - a[i - k]       # slide: add new, drop old\n        best = max(best, cur)\n    return best",
      },
      {
        t: "p",
        r: [["Both run in O(n) instead of the O(n²) brute force.", ""]],
      },
      { t: "h", lv: 2, x: "A.11 Complexity Quick Method", pg: 97 },
      {
        t: "ul",
        i: [
          [
            [
              "A single loop over n items: O(n). Nested loops over n: O(n²). A loop that halves or",
              "",
            ],
            [
              " doubles: O(log n). A loop inside a halving structure (merge sort): O(n log n).",
              "",
            ],
          ],
          [
            [
              "Recursion that branches twice with size n-1 each time: O(2ⁿ). Branches twice with",
              "",
            ],
            [
              " size n/2: O(n) or O(n log n) depending on the combine cost.",
              "",
            ],
          ],
          [
            [
              "Hash map lookups are O(1) on average; sorting costs O(n log n) and dominates a",
              "",
            ],
            [" following linear scan.", ""],
          ],
          [["Space counts extra memory, including recursion stack depth.", ""]],
        ],
      },
      { t: "h", lv: 2, x: "A.12 Common Mistakes to Avoid", pg: 97 },
      {
        t: "ul",
        i: [
          [
            [
              "Forgetting the base case or returning nothing from a recursive branch.",
              "",
            ],
          ],
          [
            ["Off-by-one errors in binary search (use ", ""],
            ["lo <= hi", "c"],
            [", ", ""],
            ["mid = (lo + hi) // 2", "c"],
            [", move to", ""],
            [" ", ""],
            ["mid + 1", "c"],
            [" or ", ""],
            ["mid - 1", "c"],
            [").", ""],
          ],
          [["Modifying a list while iterating over it.", ""]],
          [
            ["Using ", ""],
            ["list.pop(0)", "c"],
            [" as a queue.", ""],
          ],
          [
            [
              "Not marking nodes as visited in a graph, causing infinite loops.",
              "",
            ],
          ],
          [
            [
              "Mixing up inorder, preorder, and postorder: the root's position gives the name (in the",
              "",
            ],
            [" middle, before, after).", ""],
          ],
          [["Using Dijkstra with negative weights.", ""]],
          [["Forgetting empty or single-element inputs.", ""]],
        ],
      },
      { t: "h", lv: 2, x: "A.13 Four-Week DSA Practice Plan", pg: 97 },
      {
        t: "table",
        rows: [
          [
            [["Week", ""]],
            [["Topics", ""]],
            [["Problems to solve (approach in brackets)", ""]],
          ],
          [
            [["1", ""]],
            [["Arrays, strings, hashing", ""]],
            [
              ["Two-sum (hash map), valid anagram (counter),", ""],
              [" longest substring without repeating characters", ""],
              [" (sliding window), group anagrams (sorted-key", ""],
              [" map), product of array except self (prefix and", ""],
              [" suffix)", ""],
            ],
          ],
          [
            [["2", ""]],
            [["Linked lists, stacks, queues", ""]],
            [
              ["Reverse list (3 pointers), detect cycle (fast/slow),", ""],
              [" merge two sorted lists, valid parentheses (stack),", ""],
              [" implement queue with two stacks", ""],
            ],
          ],
          [
            [["3", ""]],
            [["Trees, heaps, graphs", ""]],
            [
              ["Inorder/level-order traversal, max depth, validate", ""],
              [" BST, k-th largest (heap), number of islands", ""],
              [" (DFS/BFS), course schedule (topological sort),", ""],
              [" shortest path (Dijkstra)", ""],
            ],
          ],
          [
            [["4", ""]],
            [["Recursion, DP, sorting", ""]],
            [
              ["Fibonacci with memo, climbing stairs, coin change,", ""],
              [" longest common subsequence, subsets and", ""],
              [" permutations (backtracking), merge sort and quick", ""],
              [" sort from scratch", ""],
            ],
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Daily routine:", "b"],
          [
            " 30 minutes on one new problem (try before looking at hints), 10 minutes",
            "",
          ],
          [
            " writing the pattern and complexity in a notebook, and 10 minutes re-solving one older",
            "",
          ],
          [" problem from memory.", ""],
        ],
      },
    ],
  },
  {
    id: "p46-part-b-hugging-face-step-by-step",
    title: "Part B: Hugging Face, Step By Step",
    group: "Hard-Topic Deep Dives",
    blk: null,
    items: [
      {
        t: "p",
        r: [
          ["Version note:", "b"],
          [
            " Hugging Face released Transformers v5 in January 2026, with big changes",
            "",
          ],
          [
            " to tokenizers. Code from older tutorials may break. Always check which version you have",
            "",
          ],
          [" (", ""],
          ["pip show transformers", "c"],
          [
            ") and use the official docs for that version. If an old notebook",
            "",
          ],
          [" fails, pin the version it was written for, for example ", ""],
          ['pip install "transformers==4.57.1"', "c"],
          [".", ""],
        ],
      },
      { t: "h", lv: 2, x: "B.1 The Big Picture", pg: 98 },
      {
        t: "table",
        rows: [
          [
            [],
            [],
            [["Piece", ""]],
            [["What it is", ""]],
            [["Install / import", ""]],
          ],
          [
            [],
            [],
            [["Hub", "b"]],
            [
              ["Website with models, datasets, and", ""],
              [" demo Spaces; each model has a name", ""],
              [" like ", ""],
              ["distilbert/distilbert-base-", "c"],
            ],
            [["huggingface.co", ""]],
          ],
          [[], [], [], [], []],
          [[], [], [], [["uncased", "c"]], []],
          [[], [], [], [], []],
          [
            [],
            [],
            [["transformers", "b"]],
            [["Library to load and run models", ""]],
            [["pip install transformers", "c"]],
          ],
          [
            [],
            [],
            [["datasets", "b"]],
            [["Load and process datasets efficiently", ""]],
            [["pip install datasets", "c"]],
          ],
          [
            [],
            [],
            [["tokenizers", "b"]],
            [
              ["Fast text-to-token conversion (used", ""],
              [" inside transformers)", ""],
            ],
            [["automatic", ""]],
          ],
        ],
      },
      {
        t: "table",
        rows: [
          [[["Piece", ""]], [["What it is", ""]], [["Install / import", ""]]],
          [
            [["evaluate", "b"]],
            [["Metrics (accuracy, F1, BLEU, ROUGE)", ""]],
            [["pip install evaluate", "c"]],
          ],
          [
            [["accelerate", "b"]],
            [["Run on CPU, GPU, or several devices", ""]],
            [["pip install accelerate", "c"]],
          ],
          [[], [["without code changes", ""]], []],
          [
            [["peft", "b"]],
            [["Parameter-efficient fine-tuning such as", ""]],
            [["pip install peft", "c"]],
          ],
          [[], [["LoRA", ""]], []],
          [
            [["sentence-", "b"]],
            [["Sentence embeddings for search and", ""]],
            [["pip install sentence-", "c"]],
          ],
          [
            [["transformers", "b"]],
            [["similarity", ""]],
            [["transformers", "c"]],
          ],
        ],
      },
      {
        t: "p",
        r: [
          [
            "A model on the Hub has three parts you will meet again and again: ",
            "",
          ],
          ["config", "b"],
          [" (architecture", ""],
          [" settings), ", ""],
          ["weights", "b"],
          [" (learned numbers), and a ", ""],
          ["tokenizer", "b"],
          [" (text to numbers).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Flow of any NLP model:", "b"],
          [" raw text → tokenizer → ", ""],
          ["input_ids", "c"],
          [" and ", ""],
          ["attention_mask", "c"],
          [" → model", ""],
          [" → ", ""],
          ["logits", "b"],
          [" (raw scores) → softmax or argmax → label or generated token.", ""],
        ],
      },
      { t: "h", lv: 2, x: "B.2 Easiest Start: pipeline()", pg: 99 },
      {
        t: "code",
        x: 'from transformers import pipeline\nclf = pipeline("sentiment-analysis")                     # default model \ndownloaded\nprint(clf(["I loved this course", "The lab was confusing"]))\n# [{\'label\': \'POSITIVE\', \'score\': 0.99...}, {\'label\': \'NEGATIVE\', \'score\': \n0.9...}]\nner = pipeline("ner", aggregation_strategy="simple")\nprint(ner("Priya works at Infosys in Pune"))\nqa = pipeline("question-answering")\nprint(qa(question="Where is the lab?", context="The lab is in Block C, room \n12."))\ngen = pipeline("text-generation", model="<a-model-id-from-the-Hub>")\nprint(gen("Data science is", max_new_tokens=40))',
      },
      {
        t: "p",
        r: [
          ["Other tasks:", "b"],
          [" ", ""],
          ["summarization", "c"],
          [", ", ""],
          ["translation_en_to_fr", "c"],
          [", ", ""],
          ["zero-shot-classification", "c"],
          [",", ""],
          [" ", ""],
          ["fill-mask", "c"],
          [", ", ""],
          ["image-classification", "c"],
          [", ", ""],
          ["automatic-speech-recognition", "c"],
          [", ", ""],
          ["feature- extraction", "c"],
          [" (embeddings). Pass ", ""],
          ["model=", "c"],
          [" to choose a specific model and ", ""],
          ["device=", "c"],
          [" for", ""],
          [
            " GPU. A pipeline hides tokenization and decoding, which is why it is good for demos but",
            "",
          ],
          [" you need the next section to understand what happens inside.", ""],
        ],
      },
      { t: "h", lv: 2, x: "B.3 Under the Hood: Auto Classes", pg: 100 },
      {
        t: "code",
        x: 'import torch\nfrom transformers import AutoTokenizer, AutoModelForSequenceClassification\nname = "distilbert/distilbert-base-uncased-finetuned-sst-2-english"\ntok = AutoTokenizer.from_pretrained(name)\nmodel = AutoModelForSequenceClassification.from_pretrained(name)\ninputs = tok("The lecture was great", return_tensors="pt")\nprint(inputs)                      # input_ids, attention_mask\nwith torch.no_grad():\n    logits = model(**inputs).logits\nprobs = logits.softmax(dim=-1)\nlabel = model.config.id2label[probs.argmax().item()]\nprint(label, probs.max().item())',
      },
      {
        t: "p",
        r: [
          ["Why Auto classes:", "b"],
          [" ", ""],
          ["AutoTokenizer", "c"],
          [" and ", ""],
          ["AutoModelFor...", "c"],
          [" read the model's config and", ""],
          [
            " pick the correct class, so the same code works for BERT, DistilBERT, RoBERTa, and others.",
            "",
          ],
        ],
      },
      {
        t: "table",
        rows: [
          [[["Head class", ""]], [["Task", ""]]],
          [
            [["AutoModel", "c"]],
            [["Raw hidden states (embeddings), no task head", ""]],
          ],
          [
            [["AutoModelForSequenceClassification", "c"]],
            [["Text classification, sentiment", ""]],
          ],
          [
            [["AutoModelForTokenClassification", "c"]],
            [["NER, POS tagging", ""]],
          ],
          [[["AutoModelForQuestionAnswering", "c"]], [["Extractive QA", ""]]],
          [
            [["AutoModelForCausalLM", "c"]],
            [["Left-to-right text generation (GPT-style)", ""]],
          ],
          [
            [["AutoModelForSeq2SeqLM", "c"]],
            [["Translation, summarization (T5, BART)", ""]],
          ],
          [[["AutoModelForMaskedLM", "c"]], [["Fill-mask (BERT-style)", ""]]],
        ],
      },
      {
        t: "p",
        r: [
          ["Tokenizer details:", "b"],
          [" ", ""],
          ["padding=True", "c"],
          [" makes batch items equal length; ", ""],
          ["truncation=True, max_length=128", "c"],
          [" cuts long text; ", ""],
          ["attention_mask", "c"],
          [" tells the model which tokens are real (1)", ""],
          [" and which are padding (0); ", ""],
          ["tok.decode(ids)", "c"],
          [" converts back to text; subword tokens like", ""],
          [" ", ""],
          ["##ing", "c"],
          [" appear for rare words.", ""],
        ],
      },
      { t: "h", lv: 2, x: "B.4 Text Generation", pg: 101 },
      {
        t: "code",
        x: 'from transformers import AutoTokenizer, AutoModelForCausalLM\ntok = AutoTokenizer.from_pretrained("<causal-lm-id>")\nlm = AutoModelForCausalLM.from_pretrained("<causal-lm-id>", \ndevice_map="auto")\nids = tok("Explain overfitting in one line.", \nreturn_tensors="pt").to(lm.device)\nout = lm.generate(**ids, max_new_tokens=60, do_sample=True,\n                  temperature=0.7, top_p=0.9)\nprint(tok.decode(out[0], skip_special_tokens=True))',
      },
      {
        t: "p",
        r: [
          ["Decoding controls:", "b"],
          [" greedy (always the top token; repeatable), beam search (", ""],
          ["num_beams", "c"],
          [";", ""],
          [" keeps several candidates), sampling with ", ""],
          ["temperature", "c"],
          [" (higher = more random), ", ""],
          ["top_k", "c"],
          [",", ""],
          [" ", ""],
          ["top_p", "c"],
          [" (nucleus), ", ""],
          ["repetition_penalty", "c"],
          [", ", ""],
          ["max_new_tokens", "c"],
          [". For chat models use the", ""],
          [" tokenizer's ", ""],
          ["chat template", "b"],
          [": ", ""],
          ["tok.apply_chat_template(messages, ...)", "c"],
          [" formats", ""],
          [" system/user/assistant turns the way the model was trained.", ""],
        ],
      },
      { t: "h", lv: 2, x: "B.5 Datasets Library", pg: 101 },
      {
        t: "code",
        x: 'from datasets import load_dataset\nds = load_dataset("rotten_tomatoes")          # DatasetDict with train / \nvalidation / test\nprint(ds)                                     # features and sizes\nprint(ds["train"][0])                         # {\'text\': ..., \'label\': 1}\ndef tokenize(batch):\n    return tok(batch["text"], truncation=True)\nds_tok = ds.map(tokenize, batched=True)        # fast batched preprocessing',
      },
      {
        t: "p",
        r: [
          ["Own data: ", ""],
          ['load_dataset("csv", data_files="train.csv")', "c"],
          [" or", ""],
          [" ", ""],
          ["Dataset.from_pandas(df)", "c"],
          [". Useful methods: ", ""],
          [".filter()", "c"],
          [", ", ""],
          [".select()", "c"],
          [",", ""],
          [" ", ""],
          [".shuffle(seed=42)", "c"],
          [", ", ""],
          [".train_test_split(test_size=0.2)", "c"],
          [", ", ""],
          [".rename_column()", "c"],
          [",", ""],
          [" ", ""],
          [".set_format('torch')", "c"],
          [".", ""],
        ],
      },
      {
        t: "h",
        lv: 2,
        x: "B.6 Fine-Tuning with Trainer (Full Recipe)",
        pg: 102,
      },
      {
        t: "code",
        x: 'import numpy as np, evaluate\nfrom datasets import load_dataset\nfrom transformers import (AutoTokenizer, AutoModelForSequenceClassification,\n                          DataCollatorWithPadding, TrainingArguments, \nTrainer)\nname = "distilbert/distilbert-base-uncased"\ntok = AutoTokenizer.from_pretrained(name)\nds = load_dataset("rotten_tomatoes").map(lambda b: tok(b["text"], \ntruncation=True), batched=True)\nmodel = AutoModelForSequenceClassification.from_pretrained(name, \nnum_labels=2)\nacc = evaluate.load("accuracy")\ndef compute_metrics(p):\n    preds = np.argmax(p.predictions, axis=-1)\n    return acc.compute(predictions=preds, references=p.label_ids)\nargs = TrainingArguments(output_dir="sentiment-model",\n                         learning_rate=2e-5,\n                         per_device_train_batch_size=8,\n                         per_device_eval_batch_size=8,\n                         num_train_epochs=2,\n                         weight_decay=0.01,\n                         eval_strategy="epoch")\ntrainer = Trainer(model=model, args=args,\n                  train_dataset=ds["train"], eval_dataset=ds["test"],\n                  processing_class=tok,\n                  data_collator=DataCollatorWithPadding(tok),\n                  compute_metrics=compute_metrics)\ntrainer.train()\ntrainer.evaluate()\ntrainer.save_model("sentiment-model")\n# trainer.push_to_hub()   # after `huggingface-cli login` / `hf auth login`',
      },
      { t: "h", lv: 4, x: "Understanding each part", pg: 102 },
      {
        t: "ul",
        i: [
          [
            ["Pretrained body + new head:", "b"],
            [" the transformer body already knows language; a new", ""],
            [
              " classification head is trained on your labels (transfer learning).",
              "",
            ],
          ],
          [
            ["Learning rate:", "b"],
            [
              " 2e-5 to 5e-5 is typical for fine-tuning; too high destroys pretrained",
              "",
            ],
            [" knowledge.", ""],
          ],
          [
            ["DataCollatorWithPadding:", "b"],
            [" pads each batch to its longest sequence (efficient).", ""],
          ],
          [
            ["Argument names change across versions", "b"],
            [" (older code used ", ""],
            ["evaluation_strategy", "c"],
            [" and ", ""],
            ["tokenizer=", "c"],
            ["; current docs use ", ""],
            ["eval_strategy", "c"],
            [" and ", ""],
            ["processing_class=", "c"],
            ["). If you", ""],
            [" see an unexpected-keyword error, check the version docs.", ""],
          ],
          [
            ["No GPU?", "b"],
            [" Use a small model, fewer samples (", ""],
            ['ds["train"].select(range(1000))', "c"],
            ["), or", ""],
            [" Google Colab/Kaggle.", ""],
          ],
        ],
      },
      { t: "h", lv: 2, x: "B.7 Embeddings and Semantic Search", pg: 103 },
      {
        t: "code",
        x: 'from sentence_transformers import SentenceTransformer, util\nm = SentenceTransformer("all-MiniLM-L6-v2")\ndocs = ["Gradient descent minimizes loss", "Paris is in France", "Backprop \ncomputes gradients"]\nemb = m.encode(docs, convert_to_tensor=True)\nq = m.encode("How are neural nets trained?", convert_to_tensor=True)\nscores = util.cos_sim(q, emb)[0]\nprint(docs[int(scores.argmax())])',
      },
      {
        t: "p",
        r: [
          [
            "Cosine similarity compares direction of vectors; this is the core of semantic search and",
            "",
          ],
          [" RAG retrieval.", ""],
        ],
      },
      { t: "h", lv: 2, x: "B.8 LoRA Fine-Tuning Idea (PEFT)", pg: 103 },
      {
        t: "code",
        x: 'from peft import LoraConfig, get_peft_model\ncfg = LoraConfig(r=8, lora_alpha=16, lora_dropout=0.05, \ntask_type="CAUSAL_LM")\nmodel = get_peft_model(base_model, cfg)\nmodel.print_trainable_parameters()      # typically well under 1% of all \nparameters',
      },
      {
        t: "p",
        r: [
          [
            "LoRA freezes the original weights and trains small low-rank matrices, so training needs far",
            "",
          ],
          [" less memory. Combined with quantization it is called QLoRA.", ""],
        ],
      },
      { t: "h", lv: 2, x: "B.9 Common Errors and Fixes", pg: 104 },
      {
        t: "table",
        rows: [
          [[], [["Problem", ""]], [], [["Likely cause", ""]], [["Fix", ""]]],
          [
            [],
            [["OSError: model not", "c"]],
            [],
            [
              ["Wrong id, or a gated model", ""],
              [" needs access", ""],
            ],
            [
              ["Check spelling; accept the license", ""],
              [" on the Hub; log in", ""],
            ],
          ],
          [[], [["found", "c"]], [], [], []],
          [[], [], [], [], []],
          [
            [],
            [["401 / gated repo", ""]],
            [],
            [["Not authenticated", ""]],
            [
              ["Create an access token; ", ""],
              ["hf auth login", "c"],
              [" or set ", ""],
              ["HF_TOKEN", "c"],
            ],
          ],
          [
            [],
            [["CUDA out of memory", ""]],
            [],
            [["Batch or model too large", ""]],
            [
              ["Smaller batch, ", ""],
              ["max_length", "c"],
              [",", ""],
              [" gradient accumulation, smaller", ""],
              [" model, mixed precision", ""],
            ],
          ],
          [
            [],
            [
              ["Shape or padding", ""],
              [" errors", ""],
            ],
            [],
            [
              ["Missing ", ""],
              ["padding", "c"],
              [" /collator", ""],
            ],
            [
              ["Use ", ""],
              ["DataCollatorWithPadding", "c"],
            ],
          ],
          [
            [],
            [["unexpected keyword", "c"]],
            [],
            [
              ["Library version differs from", ""],
              [" tutorial", ""],
            ],
            [
              ["Check ", ""],
              ["pip show transformers", "c"],
              [";", ""],
              [" read that version's docs or pin the", ""],
              [" version", ""],
            ],
          ],
          [[], [], [["unexpected keyword", "c"]], [], []],
          [[], [["argument", "c"]], [], [], []],
          [
            [],
            [
              ["Tokenizer warning or", ""],
              [" odd tokens after an", ""],
              [" upgrade", ""],
            ],
            [],
            [["v5 tokenizer changes", ""]],
            [
              ["Pin the older version the notebook", ""],
              [" used, or update the code", ""],
            ],
          ],
          [
            [],
            [["Slow on CPU", ""]],
            [],
            [["No GPU", ""]],
            [
              ["Use Colab/Kaggle, smaller models,", ""],
              [" ", ""],
              ["device=0", "c"],
            ],
          ],
          [
            [],
            [["Labels wrong", ""]],
            [],
            [
              ["Dataset labels not integer", ""],
              [" or ", ""],
              ["num_labels", "c"],
              [" mismatch", ""],
            ],
            [
              ["Check ", ""],
              ["ds.features", "c"],
              [", set", ""],
              [" ", ""],
              ["num_labels", "c"],
              [" and ", ""],
              ["id2label", "c"],
            ],
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Tips:", "b"],
          [" use ", ""],
          ["torch.no_grad()", "c"],
          [" for inference, ", ""],
          ["model.eval()", "c"],
          [" to disable dropout, set seeds,", ""],
          [" cache models with ", ""],
          ["HF_HOME", "c"],
          [", and keep API tokens out of notebooks (use environment", ""],
          [" variables).", ""],
        ],
      },
    ],
  },
  {
    id: "p47-part-c-langchain-step-by-step",
    title: "Part C: LangChain, Step By Step",
    group: "Hard-Topic Deep Dives",
    blk: null,
    items: [
      {
        t: "p",
        r: [
          ["Version note:", "b"],
          [" LangChain changed a lot. Version 1 made ", ""],
          ["create_agent", "c"],
          [" the standard way", ""],
          [" to build agents, slimmed the main ", ""],
          ["langchain", "c"],
          [" package, and moved many older chain", ""],
          [" classes into a separate ", ""],
          ["langchain-classic", "c"],
          [" package. Many older tutorials (with", ""],
          [" ", ""],
          ["LLMChain", "c"],
          [", ", ""],
          ["ConversationChain", "c"],
          [", ", ""],
          ["initialize_agent", "c"],
          [") no longer match current code.", ""],
          [" Check the official docs for your installed version (", ""],
          ["pip show langchain", "c"],
          [") and treat old", ""],
          [" blog posts with care.", ""],
        ],
      },
      { t: "h", lv: 2, x: "C.1 What LangChain Is For", pg: 105 },
      {
        t: "p",
        r: [
          [
            "LangChain is a toolkit for building apps around language models: calling models in a",
            "",
          ],
          [
            " standard way, templating prompts, getting structured output, connecting tools,",
            "",
          ],
          [
            " retrieving documents (RAG), and building agents. It does not train models; it connects",
            "",
          ],
          [" them to your data and actions.", ""],
        ],
      },
      {
        t: "table",
        rows: [
          [[["Concept", ""]], [["Meaning", ""]]],
          [
            [["Chat model", "b"]],
            [
              ["A wrapper over a provider's model with one", ""],
              [" common interface", ""],
            ],
          ],
          [
            [["Messages", "b"]],
            [["System, human (user), AI, and tool messages", ""]],
          ],
          [
            [["Prompt template", "b"]],
            [
              ["A reusable prompt with ", ""],
              ["{variables}", "c"],
            ],
          ],
          [
            [["Runnable / LCEL", "b"]],
            [
              ["Any component with ", ""],
              [".invoke()", "c"],
              [", ", ""],
              [".stream()", "c"],
              [",", ""],
              [" ", ""],
              [".batch()", "c"],
              ["; chain them with ", ""],
              ["|", "c"],
            ],
          ],
          [
            [["Output parser / structured output", "b"]],
            [
              ["Turn model text into strings, JSON, or Pydantic", ""],
              [" objects", ""],
            ],
          ],
          [[["Tool", "b"]], [["A function the model can ask to call", ""]]],
          [
            [["Agent", "b"]],
            [
              ["A loop: model decides, calls tools, reads results,", ""],
              [" repeats until done", ""],
            ],
          ],
          [
            [["Retriever / vector store", "b"]],
            [
              ["Finds relevant document chunks by embedding", ""],
              [" similarity", ""],
            ],
          ],
          [
            [["Checkpointer / memory", "b"]],
            [["Stores conversation state by thread", ""]],
          ],
          [
            [["LangGraph", "b"]],
            [
              ["The graph engine underneath agents for custom", ""],
              [" workflows", ""],
            ],
          ],
          [[["LangSmith", "b"]], [["Tracing and evaluation", ""]]],
        ],
      },
      { t: "h", lv: 2, x: "C.2 Setup", pg: 106 },
      {
        t: "code",
        x: 'pip install -U langchain langchain-openai     # or another provider package: \nlangchain-anthropic, langchain-google-genai, ...\n# set your key as an environment variable, never in code\n# export OPENAI_API_KEY="..."',
      },
      {
        t: "p",
        r: [
          [
            "Each provider has its own integration package and key. Keep keys in environment",
            "",
          ],
          [" variables or a ", ""],
          [".env", "c"],
          [" file (", ""],
          ["python-dotenv", "c"],
          ["), and add ", ""],
          [".env", "c"],
          [" to ", ""],
          [".gitignore", "c"],
          [".", ""],
        ],
      },
      { t: "h", lv: 2, x: "C.3 Calling a Model", pg: 106 },
      {
        t: "code",
        x: 'from langchain.chat_models import init_chat_model\nmodel = init_chat_model("<provider>:<model-name>", temperature=0.2, \ntimeout=60)\nreply = model.invoke("Explain the bias-variance trade-off in two sentences.")\nprint(reply.content)\nfor chunk in model.stream("Name three sorting algorithms"):   # streaming\n    print(chunk.content, end="")',
      },
      {
        t: "p",
        r: [
          ["init_chat_model", "c"],
          [" takes a provider-prefixed string such as ", ""],
          ["provider:model-name", "c"],
          [" (check", ""],
          [
            " the docs for supported names), so you can switch providers by changing one line. Passing",
            "",
          ],
          [" messages explicitly:", ""],
        ],
      },
      {
        t: "code",
        x: 'from langchain.messages import SystemMessage, HumanMessage\nmsgs = [SystemMessage("You are a patient tutor."), HumanMessage("What is a \nheap?")]\nprint(model.invoke(msgs).content)',
      },
      {
        t: "p",
        r: [
          [".invoke()", "c"],
          [" = one call, ", ""],
          [".stream()", "c"],
          [" = token chunks, ", ""],
          [".batch([...])", "c"],
          [" = many inputs in", ""],
          [" parallel.", ""],
        ],
      },
      { t: "h", lv: 2, x: "C.4 Prompt Templates and LCEL Chains", pg: 107 },
      {
        t: "code",
        x: 'from langchain_core.prompts import ChatPromptTemplate\nfrom langchain_core.output_parsers import StrOutputParser\nprompt = ChatPromptTemplate.from_messages([\n    ("system", "You are a tutor for {subject}."),\n    ("human", "Explain {topic} to a beginner."),\n])\nchain = prompt | model | StrOutputParser()      # the | pipe connects steps\nprint(chain.invoke({"subject": "data structures", "topic": "AVL trees"}))',
      },
      {
        t: "p",
        r: [
          [
            "The pipe means: fill the template, send to the model, parse to a string. Every piece is a",
            "",
          ],
          [" Runnable, so the whole chain also supports ", ""],
          [".stream()", "c"],
          [" and ", ""],
          [".batch()", "c"],
          [". Add steps with", ""],
          [" ", ""],
          ["RunnableLambda", "c"],
          [" for custom Python functions and ", ""],
          ["RunnableParallel", "c"],
          [" to run steps side", ""],
          [" by side.", ""],
        ],
      },
      { t: "h", lv: 2, x: "C.5 Structured Output", pg: 107 },
      {
        t: "code",
        x: 'from pydantic import BaseModel, Field\nclass Review(BaseModel):\n    sentiment: str = Field(description="positive, negative or neutral")\n    topics: list[str]\nstructured = model.with_structured_output(Review)\nr = structured.invoke("The lab was long but the instructor was excellent")\nprint(r.sentiment, r.topics)              # a real Review object, not free \ntext',
      },
      {
        t: "p",
        r: [
          [
            'This is the reliable way to get JSON-like data, much better than asking for "JSON please"',
            "",
          ],
          [" and parsing by hand.", ""],
        ],
      },
      { t: "h", lv: 2, x: "C.6 Tools and Agents", pg: 108 },
      {
        t: "code",
        x: 'from langchain.tools import tool\nfrom langchain.agents import create_agent\n@tool\ndef get_marks(student: str) -> str:\n    """Return the marks of a student by name."""      # the docstring tells \nthe model when to use the tool\n    data = {"Asha": "88", "Ravi": "76"}\n    return data.get(student, "not found")\nagent = create_agent(\n    model="<provider>:<model-name>",\n    tools=[get_marks],\n    system_prompt="You are a helpful assistant for a college.",\n)\nresult = agent.invoke({"messages": [{"role": "user", "content": "What did \nAsha score?"}]})\nprint(result["messages"][-1].content)',
      },
      {
        t: "p",
        r: [
          ["How the agent loop works:", "b"],
          [" the model reads the question and tool descriptions → decides", ""],
          [" to call ", ""],
          ['get_marks("Asha")', "c"],
          [" → the framework runs it → the result goes back as a tool", ""],
          [
            " message → the model writes the final answer. Tool names, type hints, and docstrings",
            "",
          ],
          [" matter because the model uses them to choose tools.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Memory across turns", "b"],
          [" uses a checkpointer and a thread id:", ""],
        ],
      },
      {
        t: "code",
        x: 'from langgraph.checkpoint.memory import InMemorySaver\nagent = create_agent(model="<provider>:<model-name>", tools=[get_marks],\n                     checkpointer=InMemorySaver())\ncfg = {"configurable": {"thread_id": "student-1"}}\nagent.invoke({"messages": [{"role": "user", "content": "My name is Asha"}]}, \ncfg)\nagent.invoke({"messages": [{"role": "user", "content": "What is my name?"}]}, \ncfg)',
      },
      {
        t: "p",
        r: [
          ["Same ", ""],
          ["thread_id", "c"],
          [" = same conversation. For production use a database-backed", ""],
          [" checkpointer instead of in-memory. ", ""],
          ["Middleware", "b"],
          [" lets you add behaviour around the agent", ""],
          [
            " loop (summarizing long histories, redacting personal data, asking a human to approve",
            "",
          ],
          [" actions).", ""],
        ],
      },
      { t: "h", lv: 2, x: "C.7 RAG Pipeline (Documents to Answers)", pg: 109 },
      {
        t: "p",
        r: [
          ["Steps: ", ""],
          ["load → split → embed → store → retrieve → generate.", "b"],
        ],
      },
      {
        t: "code",
        x: 'from langchain_community.document_loaders import PyPDFLoader\nfrom langchain_text_splitters import RecursiveCharacterTextSplitter\nfrom langchain_openai import OpenAIEmbeddings\nfrom langchain_community.vectorstores import FAISS\ndocs = PyPDFLoader("notes.pdf").load()                                  # 1 \nload\nsplitter = RecursiveCharacterTextSplitter(chunk_size=800, chunk_overlap=100)\nchunks = splitter.split_documents(docs)                                 # 2 \nsplit\nstore = FAISS.from_documents(chunks, OpenAIEmbeddings())                # 3-4 \nembed + store\nretriever = store.as_retriever(search_kwargs={"k": 4})                  # 5 \nretrieve top 4\nfrom langchain_core.prompts import ChatPromptTemplate\nfrom langchain_core.output_parsers import StrOutputParser\nrag_prompt = ChatPromptTemplate.from_template(\n    "Answer using only this context. If it is not there, say you don\'t \nknow.\\n\\n"\n    "Context:\\n{context}\\n\\nQuestion: {question}")\ndef format_docs(ds): return "\\n\\n".join(d.page_content for d in ds)\nfrom langchain_core.runnables import RunnablePassthrough\nrag = ({"context": retriever | format_docs, "question": \nRunnablePassthrough()}\n       | rag_prompt | model | StrOutputParser())                       # 6 \ngenerate\nprint(rag.invoke("What is gradient descent?"))',
      },
      {
        t: "p",
        r: [
          ["Tuning knobs:", "b"],
          [" chunk size and overlap, embedding model, ", ""],
          ["k", "c"],
          [", retrieval type (similarity,", ""],
          [
            " MMR for diversity, hybrid keyword + vector), metadata filters, reranking, and prompt",
            "",
          ],
          [" wording. ", ""],
          ["Evaluate", "b"],
          [
            " by checking retrieved chunks first (is the right text found?) and then",
            "",
          ],
          [
            " answer quality (faithful to context, complete). Many import paths for loaders and vector",
            "",
          ],
          [" stores live in separate packages (", ""],
          ["langchain_community", "c"],
          [", ", ""],
          ["langchain_chroma", "c"],
          [", provider", ""],
          [
            " packages), so install the matching package if an import fails.",
            "",
          ],
        ],
      },
      { t: "h", lv: 2, x: "C.8 Debugging LangChain", pg: 110 },
      {
        t: "table",
        rows: [
          [[["Problem", ""]], [["Fix", ""]]],
          [
            [
              ["ImportError", "c"],
              [" or ", ""],
              ["ModuleNotFoundError", "c"],
              [" for", ""],
              [" an old class", ""],
            ],
            [
              ["The class moved or was removed in v1;", ""],
              [" search the current docs or use ", ""],
              ["langchain- classic", "c"],
              [" for legacy code", ""],
            ],
          ],
          [
            [["Tutorial code does not run", ""]],
            [
              ["It targets an older version; check the date", ""],
              [" and version; prefer the official docs", ""],
            ],
          ],
          [
            [["Authentication error", ""]],
            [
              ["Missing or wrong API key environment", ""],
              [" variable for that provider", ""],
            ],
          ],
          [
            [["Agent never calls the tool", ""]],
            [
              ["Weak docstring or description; unclear", ""],
              [" parameter names; model without tool-", ""],
              [" calling support", ""],
            ],
          ],
          [
            [["Wrong or invented answers in RAG", ""]],
            [
              ["Check retrieved chunks; reduce chunk size;", ""],
              [" raise ", ""],
              ["k", "c"],
              ['; instruct "say you don\'t know"; add', ""],
              [" reranking", ""],
            ],
          ],
          [
            [["Rate limit or timeout", ""]],
            [
              ["Set ", ""],
              ["max_retries", "c"],
              [", ", ""],
              ["timeout", "c"],
              ["; batch with", ""],
              [" care; cache results", ""],
            ],
          ],
          [
            [["Hard to see what happened", ""]],
            [
              ["Turn on LangSmith tracing or print", ""],
              [" intermediate messages", ""],
            ],
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Security note:", "b"],
          [
            " treat retrieved documents and tool outputs as untrusted text (prompt",
            "",
          ],
          [
            " injection), restrict what tools can do, never hard-code secrets, and ask for human",
            "",
          ],
          [" approval before sensitive actions.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Learning order:", "b"],
          [
            " model call → prompt template and chain → structured output → one tool →",
            "",
          ],
          [" agent → memory → RAG → evaluation and tracing.", ""],
        ],
      },
    ],
  },
  {
    id: "p48-part-d-cloud-technology-the-hard-parts",
    title: "Part D: Cloud Technology, The Hard Parts Explained",
    group: "Hard-Topic Deep Dives",
    blk: null,
    items: [
      {
        t: "p",
        r: [
          [
            "The sections students usually find hardest: identity and access, networking, containers,",
            "",
          ],
          [
            " serverless, availability maths, and cost. Examples use AWS names; Azure and GCP have",
            "",
          ],
          [" equivalents (see the table in Block 6).", ""],
        ],
      },
      { t: "h", lv: 2, x: "D.1 A Simple Mental Model", pg: 111 },
      {
        t: "p",
        r: [
          [
            "Think of the cloud as renting a city instead of building one. ",
            "",
          ],
          ["Compute", "b"],
          [" is the workers,", ""],
          [" ", ""],
          ["storage", "b"],
          [" is the warehouses, ", ""],
          ["networking", "b"],
          [" is the roads and gates, ", ""],
          ["IAM", "b"],
          [" is the staff ID cards,", ""],
          [" and ", ""],
          ["billing", "b"],
          [" is the meter running on everything.", ""],
        ],
      },
      { t: "h", lv: 4, x: "Typical three-tier web or ML service", pg: 111 },
      {
        t: "code",
        x: "Users → DNS → Load balancer (public subnet)\n                    ↓\n            App servers / containers (private subnet, auto scaling)\n                    ↓\n            Database + object storage (private subnet)",
      },
      {
        t: "p",
        r: [
          [
            "Public parts face the internet; everything sensitive hides in private subnets and is",
            "",
          ],
          [" reachable only from inside.", ""],
        ],
      },
      { t: "h", lv: 2, x: "D.2 IAM (Identity and Access Management)", pg: 111 },
      {
        t: "table",
        rows: [
          [[["Term", ""]], [["Meaning", ""]]],
          [
            [["User", "b"]],
            [
              ["A person or application identity with long-term", ""],
              [" credentials", ""],
            ],
          ],
          [[["Group", "b"]], [["A set of users sharing permissions", ""]]],
          [
            [["Role", "b"]],
            [
              ["A set of permissions that a service or user assumes", ""],
              [" temporarily (no password); preferred for", ""],
              [" applications", ""],
            ],
          ],
          [
            [["Policy", "b"]],
            [
              ["A JSON document that allows or denies actions on", ""],
              [" resources", ""],
            ],
          ],
          [
            [["Principle of least privilege", "b"]],
            [["Give only the permissions needed", ""]],
          ],
        ],
      },
      {
        t: "h",
        lv: 4,
        x: "Example policy: read-only access to one bucket folder",
        pg: 111,
      },
      {
        t: "code",
        x: '{\n  "Version": "2012-10-17",\n  "Statement": [{\n    "Effect": "Allow",\n    "Action": ["s3:GetObject"],\n    "Resource": "arn:aws:s3:::my-bucket/reports/*"\n  }]\n}',
      },
      {
        t: "p",
        r: [
          ["How a decision is made:", "b"],
          [" everything is denied by default; an explicit ", ""],
          ["Allow", "b"],
          [" opens access;", ""],
          [" an explicit ", ""],
          ["Deny", "b"],
          [" always wins over any Allow.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Best practices:", "b"],
          [
            " turn on multi-factor authentication, never use the root account for daily",
            "",
          ],
          [
            " work, never put access keys in code or Git (use roles or a secrets manager), rotate keys,",
            "",
          ],
          [" and review permissions regularly.", ""],
        ],
      },
      { t: "h", lv: 2, x: "D.3 Networking: VPC, Subnets, Gates", pg: 112 },
      {
        t: "ul",
        i: [
          [
            ["VPC:", "b"],
            [
              " your private network in the cloud, defined by an address range in CIDR notation,",
              "",
            ],
            [" such as ", ""],
            ["10.0.0.0/16", "c"],
            [".", ""],
          ],
          [
            ["Subnet:", "b"],
            [" a slice of the VPC inside one availability zone. ", ""],
            ["Public subnet:", "b"],
            [" has a route to an", ""],
            [" internet gateway. ", ""],
            ["Private subnet:", "b"],
            [" no direct internet route; outbound access goes", ""],
            [" through a ", ""],
            ["NAT gateway", "b"],
            [".", ""],
          ],
          [
            ["Route table:", "b"],
            [" rules that say where traffic goes. ", ""],
            ["Security group:", "b"],
            [" stateful firewall on", ""],
            [" instances (replies are automatically allowed). ", ""],
            ["Network ACL:", "b"],
            [" stateless firewall on", ""],
            [" subnets.", ""],
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["CIDR arithmetic:", "b"],
          [" a ", ""],
          ["/n", "c"],
          [" prefix leaves ", ""],
          ["32 - n", "c"],
          [" host bits, so the block holds 2^(32 - n)", ""],
          [" addresses.", ""],
        ],
      },
      {
        t: "ul",
        i: [
          [
            ["/16", "c"],
            [" = 65,536 addresses; ", ""],
            ["/24", "c"],
            [" = 256 addresses; ", ""],
            ["/28", "c"],
            [" = 16 addresses.", ""],
          ],
          [
            ["AWS reserves 5 addresses in each subnet, so a ", ""],
            ["/24", "c"],
            [" gives 251 usable addresses.", ""],
          ],
          [
            ["Example plan: VPC ", ""],
            ["10.0.0.0/16", "c"],
            ["; public subnets ", ""],
            ["10.0.1.0/24", "c"],
            [", ", ""],
            ["10.0.2.0/24", "c"],
            [" (two", ""],
            [" zones); private subnets ", ""],
            ["10.0.11.0/24", "c"],
            [", ", ""],
            ["10.0.12.0/24", "c"],
            [".", ""],
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Traffic flow for a request:", "b"],
          [
            " user → DNS (Route 53) → load balancer in a public subnet → app",
            "",
          ],
          [
            " instance in a private subnet → database in a private subnet. The database security group",
            "",
          ],
          [" allows port 5432 only from the app's security group.", ""],
        ],
      },
      {
        t: "h",
        lv: 2,
        x: "D.4 Containers: Docker and Kubernetes Made Concrete",
        pg: 113,
      },
      {
        t: "p",
        r: [
          ["Why containers:", "b"],
          [
            " the app and all its dependencies are packaged together, so it runs the",
            "",
          ],
          [" same on a laptop, a server, or the cloud.", ""],
        ],
      },
      {
        t: "code",
        x: "docker build -t ml-api:1.0 .              # build image from Dockerfile\ndocker run -d -p 8000:8000 ml-api:1.0     # run container, map port\ndocker ps                                  # list running containers\ndocker logs <container-id>                 # view output\ndocker tag ml-api:1.0 <registry>/ml-api:1.0\ndocker push <registry>/ml-api:1.0          # upload to a registry (ECR, ACR, \nDocker Hub)",
      },
      {
        t: "p",
        r: [
          ["Image vs container:", "b"],
          [
            " an image is the read-only template; a container is a running instance",
            "",
          ],
          [" of it (like a class and an object).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Kubernetes in one picture:", "b"],
          [" you describe the ", ""],
          ["desired state", "b"],
          [" in YAML; Kubernetes keeps", ""],
          [" reality matching it.", ""],
        ],
      },
      {
        t: "code",
        x: "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: ml-api\nspec:\n  replicas: 3                      # run 3 identical pods\n  selector:\n    matchLabels: { app: ml-api }\n  template:\n    metadata:\n      labels: { app: ml-api }\n    spec:\n      containers:\n      - name: ml-api\n        image: <registry>/ml-api:1.0\n        ports: [{ containerPort: 8000 }]\n---\napiVersion: v1\nkind: Service\nmetadata:\n  name: ml-api\nspec:\n  selector: { app: ml-api }\n  ports: [{ port: 80, targetPort: 8000 }]\n  type: LoadBalancer",
      },
      {
        t: "p",
        r: [
          ["Flow: ", ""],
          ["kubectl apply -f file.yaml", "c"],
          [" → the Deployment creates 3 pods → if a pod dies it is", ""],
          [
            " recreated → the Service gives them one stable address and spreads traffic. Scale with",
            "",
          ],
          [" ", ""],
          ["kubectl scale deployment ml-api --replicas=5", "c"],
          [" or automatically with a Horizontal", ""],
          [
            " Pod Autoscaler based on CPU. Roll out a new version by changing the image tag;",
            "",
          ],
          [
            " Kubernetes replaces pods gradually (rolling update) and can roll back.",
            "",
          ],
        ],
      },
      { t: "h", lv: 2, x: "D.5 Serverless", pg: 114 },
      {
        t: "p",
        r: [
          [
            "You upload a function; the cloud runs it when an event happens and charges per",
            "",
          ],
          [" execution.", ""],
        ],
      },
      {
        t: "code",
        x: "# AWS Lambda handler: triggered when a file is uploaded to a bucket\ndef handler(event, context):\n    key = event['Records'][0]['s3']['object']['key']\n    print('New file:', key)\n    return {'statusCode': 200}",
      },
      {
        t: "p",
        r: [
          ["Good for:", "b"],
          [
            " event-driven tasks, APIs with spiky traffic, scheduled jobs. ",
            "",
          ],
          ["Watch for:", "b"],
          [" cold", ""],
          [
            " starts (first call is slower), time and memory limits, statelessness (keep state in a",
            "",
          ],
          [" database or storage), and vendor-specific code.", ""],
        ],
      },
      { t: "h", lv: 2, x: "D.6 Choosing Storage and Databases", pg: 114 },
      {
        t: "table",
        rows: [
          [[["Need", ""]], [["Choose", ""]]],
          [
            [
              ["Images, videos, backups, data lake", ""],
              [" files", ""],
            ],
            [["Object storage (S3, Blob, Cloud Storage)", ""]],
          ],
          [[["Disk attached to one VM", ""]], [["Block storage (EBS)", ""]]],
          [
            [["Shared folders for several servers", ""]],
            [["File storage (EFS, Azure Files)", ""]],
          ],
          [
            [["Transactions and joins", ""]],
            [
              ["Managed relational database (RDS, Azure SQL,", ""],
              [" Cloud SQL)", ""],
            ],
          ],
          [
            [["Flexible documents, massive scale", ""]],
            [["NoSQL (DynamoDB, Cosmos DB, Firestore)", ""]],
          ],
          [
            [["Analytics on huge tables", ""]],
            [
              ["Data warehouse (Redshift, BigQuery, Synapse,", ""],
              [" Snowflake)", ""],
            ],
          ],
          [
            [["Caching, sessions", ""]],
            [["In-memory (ElastiCache/Redis)", ""]],
          ],
        ],
      },
      { t: "h", lv: 2, x: "D.7 Availability and Scaling Maths", pg: 115 },
      {
        t: "ul",
        i: [
          [
            ["Downtime allowed per year:", "b"],
            [" 99.9% allows about 8.76 hours; 99.99% about 52.6", ""],
            [" minutes; 99.999% about 5.3 minutes.", ""],
          ],
          [
            ["Components in series", "b"],
            [" multiply: two services each at 99.9% give 0.999 × 0.999 ≈", ""],
            [" 99.8%.", ""],
          ],
          [
            ["Redundant components in parallel", "b"],
            [" improve availability: two independent copies at", ""],
            [
              " 99.9% fail together with probability 0.001 × 0.001 = 0.000001, so availability ≈",
              "",
            ],
            [" 99.9999%.", ""],
          ],
          [
            ["Scale out vs up:", "b"],
            [
              " add more servers behind a load balancer (out) rather than a bigger",
              "",
            ],
            [
              " server (up), and spread across at least two availability zones.",
              "",
            ],
          ],
          [
            ["Auto scaling rule example:", "b"],
            [" add an instance when average CPU is above 70% for 5", ""],
            [" minutes; remove one when below 30%.", ""],
          ],
        ],
      },
      { t: "h", lv: 2, x: "D.8 Cost Basics with a Worked Example", pg: 115 },
      {
        t: "p",
        r: [
          [
            "Assume a VM costs $0.10 per hour (illustrative number only). A month has about 730",
            "",
          ],
          [" hours.", ""],
        ],
      },
      {
        t: "ul",
        i: [
          [
            ["Always on: 0.10 × 730 = ", ""],
            ["$73 per month", "b"],
            [".", ""],
          ],
          [
            [
              "Running only 10 hours a day on weekdays (about 220 hours): 0.10 × 220 = ",
              "",
            ],
            ["$22", "b"],
            [", so", ""],
            [" turning things off saves about 70%.", ""],
          ],
          [
            [
              "Add storage, data transfer out (egress), and managed service fees; they often",
              "",
            ],
            [" surprise beginners.", ""],
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Saving levers:", "b"],
          [
            " shut down idle resources, right-size instances, use reserved or savings",
            "",
          ],
          [
            " plans for steady workloads, use spot instances for interruptible jobs, store old data in",
            "",
          ],
          [
            " cheaper tiers, set budgets and alerts, and tag resources by project so costs can be traced.",
            "",
          ],
        ],
      },
      {
        t: "h",
        lv: 2,
        x: "D.9 Walkthrough: Deploying an ML Model to the Cloud",
        pg: 116,
      },
      {
        t: "p",
        r: [
          ["1. ", ""],
          ["Train and save", "b"],
          [" the model locally (", ""],
          ["joblib.dump", "c"],
          [").", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["2. ", ""],
          ["Wrap it in an API", "b"],
          [" (FastAPI with a ", ""],
          ["/predict", "c"],
          [" route).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["3. ", ""],
          ["Write a Dockerfile", "b"],
          [", build the image, and test with ", ""],
          ["docker run", "c"],
          [" locally.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["4. ", ""],
          ["Push the image", "b"],
          [" to a container registry.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["5. ", ""],
          ["Run it", "b"],
          [
            " on a managed service (container service, serverless containers, or Kubernetes)",
            "",
          ],
        ],
      },
      { t: "p", r: [["with a public endpoint behind a load balancer.", ""]] },
      {
        t: "p",
        r: [
          ["6. ", ""],
          ["Secure it:", "b"],
          [
            " an IAM role for the service, secrets from a secrets manager, HTTPS,",
            "",
          ],
        ],
      },
      { t: "p", r: [["restricted security groups.", ""]] },
      {
        t: "p",
        r: [
          ["7. ", ""],
          ["Monitor it:", "b"],
          [" logs, latency and error metrics, alerts, and a budget alarm.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["8. ", ""],
          ["Clean up", "b"],
          [" unused resources to avoid charges.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Free-tier safety checklist:", "b"],
          [
            " set a budget alert first, use the smallest instance, avoid leaving",
            "",
          ],
          [
            " GPU machines running, delete test resources, and never commit keys.",
            "",
          ],
        ],
      },
      { t: "h", lv: 2, x: "D.10 Common Mistakes", pg: 116 },
      {
        t: "ul",
        i: [
          [
            ["Opening a database to the whole internet (", ""],
            ["0.0.0.0/0", "c"],
            [") instead of only the app tier.", ""],
          ],
          [["Hard-coding access keys in code or notebooks.", ""]],
          [
            [
              "Forgetting to stop or delete resources, leading to unexpected bills.",
              "",
            ],
          ],
          [["Putting everything in one availability zone.", ""]],
          [
            [
              "Storing important state on a container's local disk (it disappears when the container is",
              "",
            ],
            [" replaced).", ""],
          ],
          [
            [
              "Mixing up IaaS, PaaS, and SaaS responsibilities in the shared responsibility model.",
              "",
            ],
          ],
        ],
      },
    ],
  },
  {
    id: "p49-dsa-q193-q203",
    title: "DSA (Q193-Q203)",
    group: "Extra Questions for the Hard Topics (Q193-Q225)",
    blk: null,
    items: [
      {
        t: "p",
        r: [
          ["Q193.", "b"],
          [
            " Give the four-step pointer order for reversing a linked list.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" Save ", ""],
          ["next", "c"],
          ["; set ", ""],
          ["cur.next = prev", "c"],
          ["; move ", ""],
          ["prev = cur", "c"],
          ["; move ", ""],
          ["cur = next", "c"],
          [".", ""],
          [" Repeat until ", ""],
          ["cur", "c"],
          [" is None and return ", ""],
          ["prev", "c"],
          [".", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q194.", "b"],
          [" How do you delete a BST node that has two children?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Replace its value with the inorder successor (smallest in the right subtree) or",
            "",
          ],
          [" inorder predecessor, then delete that node from the subtree.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q195.", "b"],
          [" Insert 30, 20, 10 into an AVL tree. What happens?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Node 30 becomes left-left heavy; a single right rotation makes 20 the root with",
            "",
          ],
          [" 10 and 30 as children.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q196.", "b"],
          [
            " Insert 4 into the min-heap array [1, 3, 5, 7]. What is the result?",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Append at index 4; its parent (index 1) is 3 and 4 > 3, so no swap: [1, 3, 5, 7, 4].",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q197.", "b"],
          [
            " For the graph A → B, C; B → D; C → D, E; D → F; E → F, give the DFS order from A.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" A, B, D, F, C, E.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q198.", "b"],
          [" Minimum coins for 6 using coins {1, 3, 4}?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " 2 (3 + 3); greedy gives 3 coins (4 + 1 + 1), so greedy fails.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q199.", "b"],
          [" Why is merge sort O(n log n)?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " The array is halved log n times, and each level performs O(n) merge work;",
            "",
          ],
          [" recurrence T(n) = 2T(n/2) + n.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q200.", "b"],
          [
            " Why does Dijkstra with a binary heap run in O((V + E) log V)?",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Each edge may trigger a heap push or update costing O(log V), and each vertex",
            "",
          ],
          [" is extracted once at O(log V).", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q201.", "b"],
          [" When does the sliding window pattern apply?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " For contiguous subarray or substring questions (longest, shortest, sum, count of",
            "",
          ],
          [
            " distinct) where you can update the window incrementally in O(1) per step.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q202.", "b"],
          [" How does memoization change the time of recursive Fibonacci?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " From about O(2ⁿ) to O(n), because each subproblem is computed once and then",
            "",
          ],
          [" looked up.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q203.", "b"],
          [" Evaluate the postfix expression ", ""],
          ["5 1 2 + 4 * + 3 -", "c"],
          [".", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" 1 2 + = 3; 3 4 * = 12; 5 + 12 = 17; 17 - 3 = 14.", ""],
        ],
      },
    ],
  },
  {
    id: "p50-hugging-face-q204-q210",
    title: "Hugging Face (Q204-Q210)",
    group: "Extra Questions for the Hard Topics (Q193-Q225)",
    blk: null,
    items: [
      {
        t: "p",
        r: [
          ["Q204.", "b"],
          [" ", ""],
          ["pipeline()", "c"],
          [" vs Auto classes?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " A pipeline bundles tokenization, model, and post-processing for quick use; Auto",
            "",
          ],
          [
            " classes give separate control of the tokenizer and model for custom inputs, batching,",
            "",
          ],
          [" training, and inspection of logits.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q205.", "b"],
          [" What are logits and how do you get probabilities?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Raw, unnormalized scores from the final layer; apply softmax (or sigmoid for",
            "",
          ],
          [
            " multi-label) to get probabilities, argmax for the predicted class.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q206.", "b"],
          [" What is the attention mask for?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " It marks real tokens (1) versus padding (0) so the model ignores padding in",
            "",
          ],
          [" batches of unequal length.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q207.", "b"],
          [" Why use a small learning rate such as 2e-5 when fine-tuning?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Pretrained weights already encode useful language knowledge; a large rate",
            "",
          ],
          [
            " would overwrite them (catastrophic forgetting) and destabilize training.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q208.", "b"],
          [" What does ", ""],
          ["DataCollatorWithPadding", "c"],
          [" do?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Pads each batch dynamically to the longest sequence in that batch, saving",
            "",
          ],
          [
            " memory and time compared with padding everything to a fixed maximum.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q209.", "b"],
          [" How do ", ""],
          ["temperature", "c"],
          [" and ", ""],
          ["top_p", "c"],
          [" change generation?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Higher temperature flattens the token distribution (more varied output); ",
            "",
          ],
          ["top_p", "c"],
          [
            " restricts sampling to the smallest set of tokens whose probabilities sum to p; low values",
            "",
          ],
          [" give focused, repeatable text.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q210.", "b"],
          [" Why might a notebook from last year fail today?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Library versions drifted; major releases such as Transformers v5 changed APIs",
            "",
          ],
          [
            " and tokenizers. Pin versions or update the code using the current docs.",
            "",
          ],
        ],
      },
    ],
  },
  {
    id: "p51-langchain-q211-q217",
    title: "LangChain (Q211-Q217)",
    group: "Extra Questions for the Hard Topics (Q193-Q225)",
    blk: null,
    items: [
      {
        t: "p",
        r: [
          ["Q211.", "b"],
          [" What does ", ""],
          ["|", "c"],
          [" do in ", ""],
          ["prompt | model | parser", "c"],
          ["?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " It composes Runnables, passing each step's output as the next step's input,",
            "",
          ],
          [" producing a new Runnable with ", ""],
          [".invoke", "c"],
          [", ", ""],
          [".stream", "c"],
          [", and ", ""],
          [".batch", "c"],
          [".", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q212.", "b"],
          [" Why use ", ""],
          ["with_structured_output", "c"],
          ["?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " It makes the model return data matching a schema (e.g. a Pydantic class), so you",
            "",
          ],
          [" get validated fields instead of parsing free text.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q213.", "b"],
          [" How does an agent decide which tool to call?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " The model reads each tool's name, argument types, and docstring and chooses",
            "",
          ],
          [
            " based on the user request, so clear descriptions are essential.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Q214.", "b"],
          [" What is ", ""],
          ["thread_id", "c"],
          [" in a checkpointer config?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " The key identifying one conversation; calls with the same thread id share saved",
            "",
          ],
          [" state and history.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q215.", "b"],
          [" List the RAG steps and why use chunk overlap.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Load, split, embed, store, retrieve, generate. Overlap keeps sentences that",
            "",
          ],
          [" straddle chunk boundaries from losing context.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q216.", "b"],
          [" Why does old LangChain tutorial code often fail?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" The library was restructured (v1 centred on ", ""],
          ["create_agent", "c"],
          ["; legacy chains moved", ""],
          [" to ", ""],
          ["langchain-classic", "c"],
          ["), and imports and class names changed.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q217.", "b"],
          [" What is a prompt-injection risk in RAG or agents?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " Retrieved documents or tool outputs can contain instructions that manipulate",
            "",
          ],
          [
            " the model; mitigate by treating them as untrusted, limiting tool permissions, validating",
            "",
          ],
          [" outputs, and requiring human approval for sensitive actions.", ""],
        ],
      },
    ],
  },
  {
    id: "p52-cloud-q218-q225",
    title: "Cloud (Q218-Q225)",
    group: "Extra Questions for the Hard Topics (Q193-Q225)",
    blk: null,
    items: [
      {
        t: "p",
        r: [
          ["Q218.", "b"],
          [
            " How many addresses are in a /24, and how many are usable in an AWS subnet?",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" 256 addresses; 251 usable because AWS reserves 5.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q219.", "b"],
          [
            " Two services in series each have 99.9% availability. What is the combined",
            "",
          ],
          [" availability?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" 0.999 × 0.999 ≈ 99.8%.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q220.", "b"],
          [
            " If one IAM policy allows an action and another denies it, what happens?",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" The explicit Deny wins.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q221.", "b"],
          [" Public vs private subnet?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " A public subnet has a route to an internet gateway; a private subnet does not and",
            "",
          ],
          [" reaches the internet (if needed) through a NAT gateway.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q222.", "b"],
          [" Why place a database in a private subnet?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " To prevent direct internet access, reducing attack surface; only the application",
            "",
          ],
          [" tier can reach it through security group rules.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q223.", "b"],
          [" What does a Horizontal Pod Autoscaler do?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " It changes the number of pod replicas automatically based on metrics such as",
            "",
          ],
          [" CPU or custom metrics.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q224.", "b"],
          [" What is a cold start in serverless?", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [
            " The extra latency when a function runs on a new execution environment that",
            "",
          ],
          [" must be created and initialized first.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["Q225.", "b"],
          [
            " A VM costs $0.10/hour. Estimate the monthly cost if it runs 24/7.",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["Answer:", "b"],
          [" About 730 hours × $0.10 = $73.", ""],
        ],
      },
    ],
  },
  {
    id: "p53-block-1-solutions-programming-core",
    title: "Block 1 Solutions: Programming Core",
    group: "Practice Task Solutions (Every Practice Task Answered)",
    blk: "1",
    items: [
      {
        t: "p",
        r: [
          [
            'Every "Practice:" task in the blocks above, and every problem in the DSA four-week plan, is',
            "",
          ],
          [
            " solved here with working code and a short explanation. Try each task yourself first, then",
            "",
          ],
          [" compare. Solutions are numbered PS1 onward.", ""],
        ],
      },
      { t: "h", lv: 3, x: "1.1 Fundamentals of Programming", pg: 120 },
      {
        t: "p",
        r: [
          ["PS1.", "b"],
          [" Factorial both recursively and iteratively.", ""],
          [" ", ""],
          ["Answer:", "b"],
        ],
      },
      {
        t: "code",
        x: "def fact_rec(n):\n    return 1 if n <= 1 else n * fact_rec(n - 1)      # base case + smaller \nproblem\ndef fact_iter(n):\n    result = 1\n    for i in range(2, n + 1):\n        result *= i\n    return result\nprint(fact_rec(5), fact_iter(5))   # 120 120",
      },
      {
        t: "p",
        r: [
          [
            "Both are O(n) time; recursion uses O(n) stack space, iteration O(1).",
            "",
          ],
        ],
      },
      {
        t: "p",
        r: [
          ["PS2.", "b"],
          [" Reverse a string, and check for a palindrome.", ""],
          [" ", ""],
          ["Answer:", "b"],
        ],
      },
      {
        t: "code",
        x: "def reverse(s):\n    return s[::-1]\ndef is_palindrome(s):\n    clean = ''.join(c.lower() for c in s if c.isalnum())\n    return clean == clean[::-1]\nprint(reverse('data'))                      # atad\nprint(is_palindrome('A man, a plan, a canal: Panama'))   # True",
      },
      {
        t: "p",
        r: [
          ["PS3.", "b"],
          [" Print a Fibonacci series.", ""],
          [" ", ""],
          ["Answer:", "b"],
        ],
      },
      {
        t: "code",
        x: "def fib_series(n):\n    a, b = 0, 1\n    out = []\n    for _ in range(n):\n        out.append(a)\n        a, b = b, a + b\n    return out\nprint(fib_series(10))   # [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]",
      },
      {
        t: "p",
        r: [
          ["PS4.", "b"],
          [" Build a ", ""],
          ["BankAccount", "c"],
          [" class with deposit and withdraw.", ""],
          [" ", ""],
          ["Answer:", "b"],
        ],
      },
      {
        t: "code",
        x: "class BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self._balance = balance          # underscore = encapsulated\n    def deposit(self, amount):\n        if amount <= 0:\n            raise ValueError('Deposit must be positive')\n        self._balance += amount\n    def withdraw(self, amount):\n        if amount > self._balance:\n            raise ValueError('Insufficient funds')\n        self._balance -= amount\n    @property\n    def balance(self):\n        return self._balance\nacc = BankAccount('Asha', 1000)\nacc.deposit(500); acc.withdraw(300)\nprint(acc.balance)   # 1200",
      },
      {
        t: "p",
        r: [
          [
            "This shows encapsulation (protected balance), validation with exceptions, and a read-only",
            "",
          ],
          [" property.", ""],
        ],
      },
      { t: "h", lv: 3, x: "1.2 Python Programming", pg: 122 },
      {
        t: "p",
        r: [
          ["PS5.", "b"],
          [
            " Load a CSV, clean nulls, group by a column, and plot the result.",
            "",
          ],
          [" ", ""],
          ["Answer:", "b"],
        ],
      },
      {
        t: "code",
        x: "import pandas as pd\nimport matplotlib.pyplot as plt\ndf = pd.read_csv('sales.csv')\nprint(df.info()); print(df.isna().sum())          # inspect missing values\ndf = df.drop_duplicates()\ndf['amount'] = df['amount'].fillna(df['amount'].median())   # numeric: median\ndf['region'] = df['region'].fillna('Unknown')               # categorical: \nlabel\ndf = df.dropna(subset=['order_id'])                         # key must exist\nsummary = df.groupby('region')['amount'].mean().sort_values(ascending=False)\nsummary.plot(kind='bar', title='Average sale by region')\nplt.ylabel('Average amount'); plt.tight_layout(); plt.show()",
      },
      {
        t: "p",
        r: [
          [
            "Pattern: inspect, clean (drop duplicates, impute, drop invalid), aggregate, visualize.",
            "",
          ],
        ],
      },
      { t: "h", lv: 3, x: "1.3 Data Structures", pg: 122 },
      {
        t: "p",
        r: [
          ["PS6.", "b"],
          [
            " Implement stack, queue, linked list, BST, BFS, DFS, binary search, and merge sort.",
            "",
          ],
          [" ", ""],
          ["Answer:", "b"],
        ],
      },
      {
        t: "code",
        x: "from collections import deque\nclass Stack:                                  # LIFO\n    def __init__(self): self.items = []\n    def push(self, x): self.items.append(x)\n    def pop(self): return self.items.pop() if self.items else None\n    def peek(self): return self.items[-1] if self.items else None\n    def is_empty(self): return not self.items\nclass Queue:                                  # FIFO\n    def __init__(self): self.items = deque()\n    def enqueue(self, x): self.items.append(x)\n    def dequeue(self): return self.items.popleft() if self.items else None\n    def is_empty(self): return not self.items\nclass Node:\n    def __init__(self, data): self.data, self.next = data, None\nclass LinkedList:\n    def __init__(self): self.head = None\n    def append(self, data):\n        node = Node(data)\n        if not self.head:\n            self.head = node; return\n        cur = self.head\n        while cur.next: cur = cur.next\n        cur.next = node\n    def delete(self, data):\n        if not self.head: return\n        if self.head.data == data:\n            self.head = self.head.next; return\n        cur = self.head\n        while cur.next and cur.next.data != data: cur = cur.next\n        if cur.next: cur.next = cur.next.next\n    def reverse(self):\n        prev, cur = None, self.head\n        while cur:\n            cur.next, prev, cur = prev, cur, cur.next\n        self.head = prev\n    def to_list(self):\n        out, cur = [], self.head\n        while cur: out.append(cur.data); cur = cur.next\n        return out\nclass TreeNode:\n    def __init__(self, key): self.key, self.left, self.right = key, None, \nNone\nclass BST:\n    def __init__(self): self.root = None\n    def insert(self, key):\n        self.root = self._insert(self.root, key)\n    def _insert(self, node, key):\n        if node is None: return TreeNode(key)\n        if key < node.key: node.left = self._insert(node.left, key)\n        elif key > node.key: node.right = self._insert(node.right, key)\n        return node\n    def search(self, key):\n        node = self.root\n        while node:\n            if key == node.key: return True\n            node = node.left if key < node.key else node.right\n        return False\n    def inorder(self, node='root'):\n        node = self.root if node == 'root' else node\n        return (self.inorder(node.left) + [node.key] + \nself.inorder(node.right)) if node else []\ndef bfs(graph, start):\n    seen, q, order = {start}, deque([start]), []\n    while q:\n        u = q.popleft(); order.append(u)\n        for v in graph[u]:\n            if v not in seen: seen.add(v); q.append(v)\n    return order\ndef dfs(graph, start):\n    seen, stack, order = set(), [start], []\n    while stack:\n        u = stack.pop()\n        if u in seen: continue\n        seen.add(u); order.append(u)\n        stack.extend(reversed(graph[u]))      # keep adjacency order\n    return order\ndef binary_search(a, target):\n    lo, hi = 0, len(a) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if a[mid] == target: return mid\n        lo, hi = (mid + 1, hi) if a[mid] < target else (lo, mid - 1)\n    return -1",
      },
      {
        t: "p",
        r: [
          ["Testing:", "b"],
          [" ", ""],
          [
            "t = BST(); [t.insert(x) for x in [8,3,10,1,6,14]]; t.inorder()",
            "c",
          ],
          [" returns", ""],
          [" ", ""],
          ["[1, 3, 6, 8, 10, 14]", "c"],
          [". For ", ""],
          [
            "g = {'A':['B','C'],'B':['D'],'C':['D','E'],'D': ['F'],'E':['F'],'F':[]}",
            "c",
          ],
          [", ", ""],
          ["bfs(g,'A')", "c"],
          [" gives A B C D E F and ", ""],
          ["dfs(g,'A')", "c"],
          [" gives A B D F", ""],
          [" C E. The merge sort implementation is in section A.8.", ""],
        ],
      },
      { t: "h", lv: 3, x: "1.4 Expert Python", pg: 125 },
      {
        t: "p",
        r: [
          ["PS7.", "b"],
          [
            " Write a caching decorator, a generator that reads a large file, a custom context",
            "",
          ],
          [" manager, and three pytest tests.", ""],
          [" ", ""],
          ["Answer:", "b"],
        ],
      },
      {
        t: "code",
        x: "import functools, time\nfrom contextlib import contextmanager\ndef cache(func):                                   # caching decorator\n    store = {}\n    @functools.wraps(func)\n    def wrapper(*args):\n        if args not in store:\n            store[args] = func(*args)\n        return store[args]\n    return wrapper\n@cache\ndef slow_square(n):\n    time.sleep(1)\n    return n * n\n# first call takes 1 s, repeated calls are instant (or use \nfunctools.lru_cache)\ndef read_lines(path):                              # generator: one line at a \ntime\n    with open(path) as f:\n        for line in f:\n            yield line.rstrip('\\n')\nclass Timer:                                       # class-based context \nmanager\n    def __enter__(self):\n        self.start = time.time(); return self\n    def __exit__(self, exc_type, exc, tb):\n        print('elapsed', round(time.time() - self.start, 3), 's')\n        return False                               # do not hide exceptions\n@contextmanager                                    # function-based version\ndef timer():\n    start = time.time()\n    try:\n        yield\n    finally:\n        print('elapsed', round(time.time() - start, 3), 's')",
      },
      {
        t: "p",
        r: [
          ["Three pytest tests (file ", ""],
          ["test_basics.py", "c"],
          ["):", ""],
        ],
      },
      {
        t: "code",
        x: "import pytest\nfrom basics import fact_iter, is_palindrome, BankAccount\ndef test_factorial():\n    assert fact_iter(5) == 120 and fact_iter(0) == 1\ndef test_palindrome():\n    assert is_palindrome('Racecar') is True\n    assert is_palindrome('hello') is False\ndef test_withdraw_too_much():\n    acc = BankAccount('Ravi', 100)\n    with pytest.raises(ValueError):\n        acc.withdraw(500)",
      },
      {
        t: "p",
        r: [
          ["Run with ", ""],
          ["pytest -v", "c"],
          [".", ""],
        ],
      },
    ],
  },
  {
    id: "p54-block-1-solutions-dsa-practice-plan-we",
    title: "Block 1 Solutions: DSA Practice Plan, Weeks 1 and 2",
    group: "Practice Task Solutions (Every Practice Task Answered)",
    blk: "1",
    items: [
      {
        t: "p",
        r: [
          ["PS8.", "b"],
          [" Two-sum (hash map).", ""],
          [" ", ""],
          ["Answer:", "b"],
          [" Store each number's index; for every ", ""],
          ["x", "c"],
          [" look up ", ""],
          ["target - x", "c"],
          [". O(n) time.", ""],
        ],
      },
      {
        t: "code",
        x: "def two_sum(nums, target):\n    seen = {}\n    for i, x in enumerate(nums):\n        if target - x in seen:\n            return [seen[target - x], i]\n        seen[x] = i",
      },
      {
        t: "p",
        r: [
          ["PS9.", "b"],
          [" Valid anagram (counter).", ""],
          [" ", ""],
          ["Answer:", "b"],
        ],
      },
      {
        t: "code",
        x: "from collections import Counter\ndef is_anagram(a, b):\n    return Counter(a) == Counter(b)",
      },
      {
        t: "p",
        r: [
          ["PS10.", "b"],
          [
            " Longest substring without repeating characters (sliding window).",
            "",
          ],
          [" ", ""],
          ["Answer:", "b"],
          [
            " Move the right end forward; when a character repeats, move the left end past its",
            "",
          ],
          [" last position.", ""],
        ],
      },
      {
        t: "code",
        x: "def longest_unique(s):\n    last, left, best = {}, 0, 0\n    for right, ch in enumerate(s):\n        if ch in last and last[ch] >= left:\n            left = last[ch] + 1\n        last[ch] = right\n        best = max(best, right - left + 1)\n    return best        # 'abcabcbb' -> 3",
      },
      {
        t: "p",
        r: [
          ["PS11.", "b"],
          [" Group anagrams (sorted-key map).", ""],
          [" ", ""],
          ["Answer:", "b"],
        ],
      },
      {
        t: "code",
        x: "from collections import defaultdict\ndef group_anagrams(words):\n    groups = defaultdict(list)\n    for w in words:\n        groups[''.join(sorted(w))].append(w)\n    return list(groups.values())\n# ['eat','tea','tan','ate','nat','bat'] -> [['eat','tea','ate'],\n['tan','nat'],['bat']]",
      },
      {
        t: "p",
        r: [
          ["PS12.", "b"],
          [
            " Product of array except self (prefix and suffix, no division).",
            "",
          ],
          [" ", ""],
          ["Answer:", "b"],
        ],
      },
      {
        t: "code",
        x: "def product_except_self(a):\n    n = len(a); out = [1] * n\n    left = 1\n    for i in range(n):\n        out[i] = left; left *= a[i]          # product of everything to the \nleft\n    right = 1\n    for i in range(n - 1, -1, -1):\n        out[i] *= right; right *= a[i]       # multiply by everything to the \nright\n    return out        # [1,2,3,4] -> [24,12,8,6]",
      },
      {
        t: "p",
        r: [
          ["PS13.", "b"],
          [" Reverse a linked list (three pointers).", ""],
          [" ", ""],
          ["Answer:", "b"],
          [" See section A.3 (", ""],
          ["prev", "c"],
          [", ", ""],
          ["cur", "c"],
          [", ", ""],
          ["nxt", "c"],
          ["); also ", ""],
          ["LinkedList.reverse", "c"],
          [" in PS6.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["PS14.", "b"],
          [" Detect a cycle (fast and slow pointers).", ""],
          [" ", ""],
          ["Answer:", "b"],
        ],
      },
      {
        t: "code",
        x: "def has_cycle(head):\n    slow = fast = head\n    while fast and fast.next:\n        slow, fast = slow.next, fast.next.next\n        if slow is fast:\n            return True\n    return False",
      },
      {
        t: "p",
        r: [
          ["PS15.", "b"],
          [" Merge two sorted linked lists.", ""],
          [" ", ""],
          ["Answer:", "b"],
        ],
      },
      {
        t: "code",
        x: "def merge_lists(a, b):\n    dummy = tail = Node(0)\n    while a and b:\n        if a.data <= b.data: tail.next, a = a, a.next\n        else:                tail.next, b = b, b.next\n        tail = tail.next\n    tail.next = a or b\n    return dummy.next",
      },
      {
        t: "p",
        r: [
          ["PS16.", "b"],
          [" Valid parentheses (stack).", ""],
          [" ", ""],
          ["Answer:", "b"],
          [" See the ", ""],
          ["balanced", "c"],
          [" function in section A.4: push openers, pop and match on", ""],
          [" closers, valid if the stack is empty at the end.", ""],
        ],
      },
      {
        t: "p",
        r: [
          ["PS17.", "b"],
          [" Implement a queue using two stacks.", ""],
          [" ", ""],
          ["Answer:", "b"],
        ],
      },
      {
        t: "code",
        x: "class QueueTwoStacks:\n    def __init__(self): self.inp, self.out = [], []\n    def enqueue(self, x): self.inp.append(x)\n    def dequeue(self):\n        if not self.out:\n            while self.inp: self.out.append(self.inp.pop())   # reverse order \nonce\n        return self.out.pop() if self.out else None",
      },
      {
        t: "p",
        r: [
          [
            "Each element moves at most twice, so dequeue is amortized O(1).",
            "",
          ],
        ],
      },
    ],
  },
];
