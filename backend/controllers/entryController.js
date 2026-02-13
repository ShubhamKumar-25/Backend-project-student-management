
const Entry = require('../models/Entry');

exports.createEntry = async (req, res) => {
    const entry = await Entry.create({
        user: req.user.id,
        ...req.body
    });
    res.json(entry)
};

exports.getMyEntries = async (req, res) => {
    const entries = await Entry.find({user: req.user.id})
    res.json(entries);
};

exports.deleteEntry = async (req, res) => {
    const entry = await Entry.findByIdAndDelete({
        _id: req.params.id,
        user: req.user.id
    });
    if(!entry){
        return res.status(404).json({message: "Entry not found or not authorized"})
    }
    res.json({message: "Entry deleted successfully"});
};
 

exports.updateEntry = async (req, res) => {
    const entry = await Entry.findByIdAndUpdate(
        { _id: req.params.id, user: req.user.id },
        req.body,
        { returnDocument: 'after' }
    );

    if(!entry){
        return res.status(400).json({ message: "Entry not found"})
    }
    res.json(entry);
};


// exports.getReport = async (req, res) => {
//   const entries = await Entry.find({ user: req.user.id });

//   let totalHours = 0;
//   let totalDsa = 0;

//   entries.forEach(entry => {
//     totalHours += entry.codingHours;
//     totalDsa += entry.dsaSolved;
//   });

//   const score = (totalHours * 2) + (totalDsa * 5);

//   res.json({
//     totalEntries: entries.length,
//     totalCodingHours: totalHours,
//     totalDsaSolved: totalDsa,
//     productivityScore: score
//   });
// };

exports.getReport = async (req, res) => {
  const { start, end } = req.query;

  let filter = { user: req.user.id };

  if (start && end) {
    filter.date = {
      $gte: new Date(start),
      $lte: new Date(end)
    };
  }

  const entries = await Entry.find(filter);

  let totalHours = 0;
  let totalDsa = 0;

  entries.forEach(entry => {
    totalHours += entry.codingHours;
    totalDsa += entry.dsaSolved;
  });

  const score = (totalHours * 2) + (totalDsa * 5);

  res.json({
    totalEntries: entries.length,
    totalCodingHours: totalHours,
    totalDsaSolved: totalDsa,
    productivityScore: score
  });
};
