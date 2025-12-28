1. Selecting Elements: The Different MethodsChoosing the right selector depends on whether you are looking for a specific ID, a group of classes, or using complex CSS logic.MethodReturnsBest Use CasegetElementByIdA single elementFastest way to grab a unique element by its id.getElementsByClassNameAn HTMLCollection (live)Grabbing all elements with a specific class.querySelectorThe first matching elementWhen you need CSS-style selectors (e.g., div > p.active).querySelectorAllA Static NodeListWhen you need all elements matching a CSS selector

2.Creating and Inserting Elements
Manipulating the DOM involves a three-step process: create, configure, and attach.

Create: const newDiv = document.createElement('div');

Configure: newDiv.textContent = "Hello World!"; or newDiv.classList.add('box');

Insert: \* parentElement.appendChild(newDiv) (Adds it as the last child).

parentElement.prepend(newDiv) (Adds it as the first child).

referenceElement.before(newDiv) or after() (Adds it relative to a sibling).

3.Event Bubbling
When an event happens on an element, it doesn't just stay there. It "bubbles" up the DOM tree like a bubble in water.

How it works: If you click a <button> inside a <div>, the click event first fires on the button, then on the div, then on the <body>, and finally on the document.

The Flow: Target Element → Parent → Grandparent → Document.
4.Event Delegation
Event Delegation is a technique where you attach a single event listener to a parent element instead of attaching multiple listeners to every individual child.

Why it’s useful: 1. Memory Efficiency: One listener uses less memory than 100 listeners. 2. Dynamic Elements: If you add new child elements via JavaScript later, the parent's listener will automatically handle their events because of bubbling.

How to do it: Use event.target inside the parent listener to identify which specific child was clicked.
5.preventDefault() vs. stopPropagation()
These two methods are often confused, but they serve completely different purposes.

preventDefault()
This stops the browser's default behavior.

Example: Stopping a link from opening a URL or stopping a form from refreshing the page when submitted.

Does it stop bubbling? No.

stopPropagation()
This stops the event from bubbling up the DOM tree.

Example: If you have a click listener on a button AND its parent div, calling this on the button prevents the parent’s listener from ever seeing the click.

Does it stop default behavior? No.
