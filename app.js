  const express = require('express');                                                                      
  const morgan = require('morgan');                                                                        
  const app = express();                                                                                   
                                                                                                           
  const PORT = 3003;

  app.use(morgan('dev')); // logs every request to stdout

  app.get('/', (req, res) => {
    res.json({ message: "Hello Aman boss!" });
  });

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
