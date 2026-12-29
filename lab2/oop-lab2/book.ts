class Book {
  private title: string;
  private borrowed = false;

  constructor(title: string) {
    this.title = title;
  }

  // A book that is already borrowed cannot be borrowed again
  borrow(): boolean {
    if (this.borrowed) {
      return false;
    }
    this.borrowed = true;
    return true;
  }

  // A book that is not borrowed cannot be given back
  giveBack(): boolean {
    if (!this.borrowed) {
      return false;
    }
    this.borrowed = false;
    return true;
  }

  isBorrowed(): boolean {
    return this.borrowed;
  }
}

const book = new Book("Clean Code");
console.log(book.borrow());
console.log(book.borrow());
console.log(book.giveBack());
console.log(book.giveBack());
console.log(book.isBorrowed());
