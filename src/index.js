function LinkedList() {
  this.head = null;
  const append = (value) => {
    let newNode = new Node(value);
    if (!this.head) {
      this.head = newNode;
      return;
    }
    let current = this.head;
    while (current.nextNode) {
      current = current.nextNode;
    }
    current.nextNode = newNode;
  };
  const prepend = (value) => {
    let newNode = new Node(value);
    newNode.nextNode = this.head;
    this.head = newNode;
  };
  const size = () => {
    let current = this.head;
    let total = 0;
    if (!this.head) {
      return total;
    }
    while (current) {
      total++;
      current = current.nextNode;
    }
    return total;
  };

  const getHead = () => {
    if (!this.head) {
      return undefined;
    }
    return this.head.value;
  };
  const tail = () => {
    if (!this.head) {
      return undefined;
    }
    let current = this.head;

    while (current) {
      if (!current.nextNode) {
        return current.value;
      }
      current = current.nextNode;
    }
  };
  const at = (index) => {
    let current = this.head;
    let currentIndex = 0;
    if (!this.head) {
      return undefined;
    }
    while (current) {
      if (currentIndex == index) {
        return current.value;
      }
      currentIndex += 1;
      current = current.nextNode;
    }
  };

  const pop = () => {
    if (!this.head) {
      return undefined;
    }
    let poppedNode = this.head;
    this.head = this.head.nextNode;
    return 'Popped Node: ' + poppedNode.value;
  };

  const contains = (value) => {
    let current = this.head;
    while (current) {
      if (current.value == value) {
        return true;
      }
      if (!current.nextNode) {
        return false;
      }
      current = current.nextNode;
    }
  };

  const findIndex = (value) => {
    let current = this.head;
    let indexResult = 0;
    while (current) {
      if (current.value == value) {
        return indexResult;
      }
      if (!current.nextNode) {
        indexResult = -1;
        return indexResult;
      }
      indexResult += 1;
      current = current.nextNode;
    }
  };
  const toString = () => {
    let current = this.head;
    let result = '';

    while (current) {
      result += ' ( ' + current.value + ' ) ' + '->';
      current = current.nextNode;
    }
    return result + ' null';
  };
  const insertAt = (value, targetIndex) => {
    if (targetIndex < 0 || targetIndex > size()) {
      console.log('Target Index outside bounds');
      return;
    }
    let newNode = new Node(value);

    if (targetIndex == 0 || !this.head) {
      newNode.nextNode = this.head;
      this.head = newNode;
      console.log('Herro');
      return;
    }

    let current = this.head;
    let previous = null;
    let index = 0;
    while (current && index < targetIndex) {
      previous = current;
      current = current.nextNode;
      index++;
    }
    previous.nextNode = newNode;
    newNode.nextNode = current;
  };

  const removeAt = (targetIndex) => {
    if (!this.head) return;

    if (targetIndex < 0 || targetIndex >= size()) {
      console.log('Target Index outside bounds');
      return;
    }
    if (targetIndex === 0) {
      this.head = this.head.nextNode;
      return;
    }

    let current = this.head;
    let index = 0;

    while (index < targetIndex - 1) {
      current = current.nextNode;
      index++;
    }

    current.nextNode = current.nextNode.nextNode;
  };

  return {
    append,
    prepend,
    size,
    getHead,
    tail,
    at,
    pop,
    contains,
    findIndex,
    toString,
    insertAt,
    removeAt
  };
}

function Node(value = null, nextNode = null) {
  this.value = value;
  this.nextNode = nextNode;
}

const list = new LinkedList();

list.append('dog');
list.append('cat');
list.append('parrot');
list.append('hamster');
list.append('snake');
list.append('turtle');

console.log(list.getHead());
console.log('Core list: ' + list.toString());

list.prepend('human');

console.log('Prepend list: ' + list.toString());

console.log('List Head: ' + list.getHead());

console.log('List Size: ' + list.size());

console.log('Tail Node: ' + list.tail());

list.append('giraffe');

console.log('Tail Node(Giraffe): ' + list.tail());

console.log('List Size(+1): ' + list.size());

console.log('At Index 3: ' + list.at(3));

console.log('At Index 0: ' + list.at(0));

console.log('At Index 6: ' + list.at(6));

console.log(list.pop());

console.log('Popped List: ' + list.toString());

console.log('Contains "dog": ' + list.contains('dog'));

console.log('Contains "human": ' + list.contains('human'));

console.log('Contains "giraffe": ' + list.contains('giraffe'));

console.log('Find index (2)' + list.findIndex('parrot'));

console.log('Find index (5)' + list.findIndex('turtle'));

console.log('List Size: ' + list.size());

list.insertAt('hello', -14);

list.insertAt('End', 7);

list.insertAt('Fifth', 5);

console.log('Full List: ' + list.toString());

list.removeAt(5);

console.log('Full List: ' + list.toString());
