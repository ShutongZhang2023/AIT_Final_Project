# Anime Tracking Assistant

## Overview


For the anime lovers, a single season can involve following many anime series. Most anime update weekly, and I often find myself unable to remember the specific dates of these updates, leading to instances where I excitedly open a streaming app only to be disappointed by the absence of new episodes. This is where an Anime Tracking Assistant comes in handy.

Anime Tracking Assistant is a web app that allows users to keep track of the anime they wish to watch. Users can register and log in. After logging in, they can use the calendar page to view the specific update dates for the anime they have added. Once an anime series concludes, it automatically disappears from the calendar. Users can view their "Following List" to see the anime they are currently watching and those they have finished, and they can add new anime they want to watch from here or delete anime they are no longer watching. Users can also write comments for the anime they watched and see other users' comments on the "Forum" page, helping them decide which new anime to watch.


## Data Model

The application will store Users, Animes and Comments

* users can have multiple animes (via references)
* each anime can have multiple comments (via references)

An Example User:

```javascript
{
  username: "amineTrackingAssistant",
  password: "12345678",
  animes: // an array of references to Anime documents
}
```

An Example Anime:

```javascript
{
  name: "Bocchi the Rock!",
  startingTime: new Date(2022-10-08),
  day: "Sat",
  episodesNum: 12,
  comments: //an array of references to Comment documents
}
```

An Example Comment:

```javascript
{
  user: // a reference to a User object
  anime: // a reference to a anime object
  createdAt: // timestamp
  rate: 5, //from 1 to 5
  content: "Masterpiece!!!!!"
}
```


## [Link to Commented First Draft Schema](./src/db.mjs) 


## Wireframes

/login - page for login

![list create](documentation/login.png)

/createnewaccount - page for create a new account

![list create](documentation/createnewaccount.png)

/calendar - page that displays the update dates for all the anime a user is watching (I don't have time to finish this one)

![list create](documentation/calendar.png)

/followingList - page that displays information about all the anime a user is currently watching and has watched

![list](documentation/followingList.png)

/followingList/addnew - page for adding a new anime to watch

![list](documentation/followingList-addnew.png)

/forum - page that displays links to the comment pages for all animes

![list](documentation/forum.png)

/forum/specificAnimeName - page for showing all comments to a sepcific anime and adding new comments

![list](documentation/forum-comment.png)

## Site map

![list](documentation/sitemap.png)

## User Stories or Use Cases

![list](documentation/usecase.png)

## Research Topics

* (2 points) Use a CSS framework or UI toolkit
    * Used Bootstrap to build beautiful, responsive Web interfaces 
    * Use it in all page except "following-add.html"
* (6 points) React -> It ended up not being used
    * used react as the frontend framework to improve development efficiency
* (1 points) AJAX
    * use AJAX for all form to reduce data transfer
    * Transfer data and update the page.
* (3 points) Authentication
    * use express-session
    * Guarantees that internal data cannot be accessed until the user logs in
* (3 + 2 points) Use Webpack
    * Package JavaScript, CSS, images and other resources
    * Integrate ESLint into my workflow.
    * Automatically runs on the entire codebase outside of node_modules when the file changes
    ![list](documentation/webpack.png)



11 points total out of 10 required points

## [Link to Initial Main Project File](./src/app.mjs) 


## Annotations / References Used



