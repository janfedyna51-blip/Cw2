(function() {
  const example = document.getElementById('example')
  const cw1 = document.getElementById('cw1')
  const cw2 = document.getElementById('cw2')
  const cw3 = document.getElementById('cw3')
  const answer = document.getElementById('answer')
  const form = document.querySelector('form');
  const dropdown = document.getElementById('posts');

  example.addEventListener("click", function() {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(array => {
        console.log(array)
        answer.innerHTML = JSON.stringify(array);
      })
  })

  cw1.addEventListener("click", function() {
    answer.innerHTML = "Loading..."
    
    setTimeout(
      fetch('https://jsonplaceholder.typicode.com/posts')
        .then(response => response.json())
        .then(array => {
          console.log(array)
          let listHTML = "<ul>"
          array.forEach(post => {
            listHTML += `
          <li>
            <strong>${post.title}</strong>
          <p>${post.body}</p>
                    </li>
                    `;
          });
          listHTML += '</ul>';
          answer.innerHTML = listHTML;

        }, 2000));
  })


  cw2.addEventListener("click", function() {
    //TODO
  })

  cw3.addEventListener("click", function() {
    //TODO
  })
  form.addEventListener('submit', function(event) {
    event.preventDefault();  // Stop the page from refreshing

    const postId = dropdown.value;  // Get selected value (1, 2, 3, etc.)

    console.log('Selected post:', postId);

    // Fetch that specific post
    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
      .then(response => response.json())
      .then(post => {
        console.log(post);
        answer.innerHTML = `
          <h3>${post.title}</h3>
          <p>${post.body}</p>
        `;
      });
  });
})();
