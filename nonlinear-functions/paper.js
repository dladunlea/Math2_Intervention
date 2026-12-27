/* What goes on the paper practice test: [part, problem in that part, options].
   -1 = the last problem in that part. Options:
   g = how much room it gets (1 is normal), add = words to add after the problem,
   cut = words to leave off the paper, after: ASK([…]) = follow-up questions in italics, grid = blank graph. */
const PAPER={
  1:[[1,3],[2,3],[3,2,{add:'Then write the correct answer.'}]],
  2:[[1,3],[2,3],[3,2,{add:'Is it correct? If not, write the correct factors.'}]],
  3:[[1,3,{g:.75}],[2,2,{g:1.25,cut:' Find the y-intercept and the vertex.',after:ASK(['What is the y-intercept?','What is the vertex?','Is the vertex a minimum or a maximum?'])}],[3,2,{g:2,grid:true,add:'. Label both x-intercepts, the y-intercept and the vertex.'}]],
  4:[[1,2],[2,2],[3,2,{g:1.3}]],
  5:[[1,-1,{g:.8}],[2,-1,{g:.9}],[3,-1,{g:1.3}]],
  6:[[1,-1,{g:1.2,add:'Round to the nearest hundredth.'}],[2,-1,{add:'Sketch what you see, and label the points where the graphs cross.'}],[3,-1,{g:1.2,add:'Round to the nearest hundredth.'}]],
  7:[[1,1,{g:1.25,cut:'What do the parts of each function mean?',after:ASK(['What does t represent?','What does I(t) represent?','What does C(t) represent?'])}],[2,-1,{g:1.3}],[3,-1,{g:1.3,add:'What is the maximum income?'}]],
  8:[[1,-1],[2,1,{g:1.3}],[3,-1,{g:1.2}]]
};
