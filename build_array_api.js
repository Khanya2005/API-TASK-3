// TODO: Create an empty array and use forEach() and push() to fill it with { title, genre } objects from the books

fetch("https://matthew-dean-brown.github.io/lifechoices_api/")
  .then(response => response.json())
  .then(data => {
    let booksArray = [];

    data.books.forEach(book => {
      booksArray.push({
        title: book.title,
        genre: book.genre
      });
    });

    console.log(booksArray);
  });

  // TODO: Use map() to build an array of member full names
  fetch("https://matthew-dean-brown.github.io/lifechoices_api/")
  .then(response => response.json())
  .then(data => {
    const memberNames = data.members.map(member => {
      return `${member.firstName} ${member.lastName}`;
    });

    console.log(memberNames);
  });

  // TODO: Build an array of all the genres, with no duplicates
  fetch("https://matthew-dean-brown.github.io/lifechoices_api/")
  .then(response => response.json())
  .then(data => {
    const genres = [...new Set(data.books.map(book => book.genre))];

    console.log(genres);
  });

  // TODO: Build an array of the books that are out of stock (available is 0)
  fetch("https://matthew-dean-brown.github.io/lifechoices_api/")
  .then(response => response.json())
  .then(data => {
    const outOfStockBooks = data.books.filter(book => book.available === 0);

    console.log(outOfStockBooks);
  });
 
  // TODO: Build an array of overdue loans: not yet returned and due before today
  fetch("https://matthew-dean-brown.github.io/lifechoices_api/")
  .then(response => response.json())
  .then(data => {
    const today = new Date().toISOString().split("T")[0];

    const overdueLoans = data.loans.filter(loan => {
      return loan.returned === null && loan.due < today;
    });

    console.log(overdueLoans);
  });

  // TODO: Combine the members and loans to build an array of { name, totalLoans } objects
  fetch("https://matthew-dean-brown.github.io/lifechoices_api/")
  .then(response => response.json())
  .then(data => {
    const memberLoans = data.members.map(member => {
      const totalLoans = data.loans.filter(loan => {
        return loan.memberId === member.id;
      }).length;

      return {
        name: `${member.firstName} ${member.lastName}`,
        totalLoans: totalLoans
      };
    });

    console.log(memberLoans);
  });

  //BONUS TODO: Use template literals to display one of your arrays as an HTML list on a web

 fetch("https://matthew-dean-brown.github.io/lifechoices_api/")
  .then(response => response.json())
  .then(data => {
    const bookList = data.books.map(book => {
      return `<li>${book.title} - ${book.genre}</li>`;
    }).join("");

    document.getElementById("books").innerHTML = bookList;
  });