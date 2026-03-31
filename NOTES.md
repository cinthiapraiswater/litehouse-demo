# Assignment Notes

## Assumptions made about design or requirements

### Feature 1
I kept horizontal as the default orientation. Also assumed that when the progress tracker was vertical that it would be aligned to the left of the page

### Feature 2
I made the title and descriptions slots both optional

### Feature 3
If the 'complete' boolean was set as an attribute in the HTML, the user would not be able to use the step click interactivity. I also edited the cursor to reflect as a pointer when hovering over a step.

### Bonus: 
Assumed one size icon

## Trade-offs or decisions

### Feature 1
none

### Feature 2
For the horizontal orientation, I designed the Title and description to be sharing the same wrapper as the step indicator. This causes all three to show up in line with the connector. I chose to keep them this way to simplify layout handling and ensure I was able to complete all functionality within time constraints. The text didn't get styled due to time as well.

### Feature 3
I did not implement any keyboard events due to time constraints. When activating a step, I considered keys like enter, space, or arrows, but these are used frequently and encompass many different behaviors, so I didn't feel certain when making this decision.

### Bonus
none

## Anything I would improve

### Within the features
I would have definitely changed the layout of the title and subtitle to match the figma. I would have also matched styling of the text and made the progress tracker white when contrasted against a dark container.

### Outside of the features
These are more so just ideas, but I think adding a different sizing option for the progress tracker would be nice. Another idea could be to make the border around the step indicator dynamic to show the progress the user has made within the page. For example if the user has filled half of the pages contents, then the border would be half filled. 

## Approximate time spent 
5 hrs
