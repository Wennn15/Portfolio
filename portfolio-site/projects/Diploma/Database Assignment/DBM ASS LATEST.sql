CREATE DATABASE test

CREATE TABLE MEMBER (
Member_ID nvarchar(50) PRIMARY KEY,
MEM_FirstName nvarchar(50),
MEM_LastName nvarchar(50),
MEM_Contact nvarchar(15),
MEM_Email nvarchar(100),
MEM_Address nvarchar(200),
MEM_Status varchar(10)
)

INSERT INTO MEMBER
(Member_ID, MEM_FirstName, MEM_LastName, MEM_Contact, MEM_Email, MEM_Address, MEM_Status)
VALUES
('M001', 'Andy', 'Lau', '0123456789', 'andy.lau3@gmail.com', 'Unit A-5-03, Taman Sri Endah Apartment, 57000 Sri Petaling, Kuala Lumpur', 'Active'),
('M002', 'Angelina', 'Jolie', '0112345678', 'angelina.jolie45@gmail.com', 'No.29, Taman Limbongan Indah, 75260 Melaka',	'Active'),
('M003', 'Beyonce', 'Knowles', '0198765432', 'beyonce789@gmail.com', 'Unit B-28-18 Jalan Kuching, Tuju Residences, 51200 Kuala Lumpur', 'Active'),
('M004', 'Jennie', 'Kim', '0134567890', 'jennierubyjane@gmail.com', 'No.6, Taman Kingfisher, 88400 Kota Kinabalu, Sabah', 'Active'),
('M005', 'Lalisa', 'Manobal', '0145678901', 'lalalalisa_m@gmail.com', 'No.8, Taman Desa Impian 2, Alma, 14000 Bukit Mertajam, Penang', 'Active'),
('M006', 'Jisoo', 'Kim', '0167890123', 'sooyaaa@gmail.com', 'No.31, Jalan Harmonium, Taman Desa Tebrau, 81100 Tebrau, Johor', 'Active'),
('M007', 'Rose', 'Park', '0178901234', 'roses_are_rosie@gmail.com', 'Unit F-9-10, Pangsapuri Sutera, Jalan Sutera Dahlia, 80542 Johor Bahru, Johor', 'Active'),
('M008', 'Taylor', 'Swift', '0189012345', 'taylor_swift@gmail.com', 'No.54, Jalan Harmoni, 50450 Kuala Lumpur', 'Active'),
('M009', 'Jack', 'Ma', '0156789012', 'jack.ma404@gmail.com', 'No.67, Taman Alfa Bator Jelawat, 16020 Bachok, Kelantan', 'Active'),
('M010', 'Stephen', 'Chow', '0109876543', 'stephen.chow62@gmail.com', 'No.51, Taman Rambai Utama, Jalan Raja 18, 75450 Melaka Tengah, Melaka', 'Active'),
('M011', 'Jay', 'Chu', '0123456789', 'jay.chou88@gmail.com', 'No.17, Bandar Laguna Merbok, Lorong BLM, 08000 Sungai Petani, Kedah', 'Active'),
('M012', 'Tom', 'Cruise', '0112345678', 'tom.cruise707@gmail.com', 'No.57, Villa Mutiara, 28700 Bentong, Pahang', 'Active'),
('M013', 'Elon', 'Musk', '	0198765432', 'elon.musk8@gmail.com', 'No.A359, Lorong Tok Sira 19, 26080 Kuantan, Pahang', 'Active'),
('M014', 'Bruno', 'Mars', '0134567890', 'bruno.mars10@gmail.com', 'No.38, Rimbun Ara, 70200 Seremban, Negeri Sembilan', 'Active'),
('M015', 'Charlie', 'Puth', '0145678901', 'charlie_puth@gmail.com', 'No.39, Summerwoods, Jade Hills, 43000 Kajang, Selangor', 'Active'),
('M016', 'Kim', 'Kardashian', '0167890123', 'kim_kardashian@gmail.com', 'No.27, Taman Aman, 01000 Kangar, Perlis', 'Inactive'),
('M017', 'Kendall', 'Jenner', '0178901234', 'kendall.jenner1313@gmail.com', 'No.817, Taman Chandan Putri, Persiaran Chandan 2, 33000 Kuala Kangsar, Perak', 'Inactive'),
('M018', 'Kylie', 'Jenner', '0189012345', 'kylie.jenner@gmail.com', 'No.33, Persiaran Damai, 57000 Kuala Terengganu, Terengganu', 'Inactive'),
('M019', 'Kris', 'Wu', '0156789012', 'kris.wu@gmail.com', 'Unit-8-03, The Banquet Residence, 93000 Kuching, Sarawak', 'Inactive'),
('M020', 'Justin', 'Bieber', '0109876543', 'justin.bieber@gmail.com', 'No.2, Jalan Bukit Impian, Bukit Impian Residence, 80542 Johor Bahru, Johor', 'Inactive'),
('M021', 'Emma', 'Watson', '0123456789', 'emma.watson@gmail.com', 'No.62, Taman Bukit Rangin Perdana 2, 26080 Kuantan, Pahang', 'Active'),
('M022', 'Jackie', 'Chan', '0112345678', 'jackie.chan18@gmail.com', 'Unit G-32-112, Jalan Sungai Kelubi, Kota Kemuning, 40300 Shah Alam, Selangor', 'Active'),
('M023', 'Michelle', 'Yeoh', '0198765432', 'michelle.yeoh99@gmail.com', 'No.115, Taman Seri Gemilang, Seri Manjung, 32040 Manjung, Perak', 'Active'),
('M024', 'Zendaya', 'Coleman', '0134567890', 'zendaya_28@gmail.com', 'No.2, Taman Jerai Permai, Jalan Jerai Permai 1, 08300 Gurun, Kedah', 'Active'),
('M025', 'Tom', 'Holland', '0145678901', 'tom-holland@gmail.com', 'No.86, Taman Bukit Kaya, 70200 Seremban, Negeri Sembilan', 'Active'),
('M026', 'Angelababy', 'Yang', '0167890123', 'angelababy@gmail.com', 'No.1, Taman Bunga Sejati, 71200 Rantau, Negeri Sembilan', 'Active'),
('M027', 'Jay', 'Park', '0178901234', 'jay.park87@gmail.com', 'Unit D-3-02, Kondominium Danau Idaman, Jalan 2/109F, Jalan Klang Lama, 42100 Kuala Lumpur', 'Active'),
('M028', 'Simon Dominic', 'Jung', '0189012345', 'simon.dominic84@gmail.com', 'No.42, Taman Bukit Pantai, Bukit Bandaraya, 59100 Bangsar, Kuala Lumpur', 'Active'),
('M029', 'Shawn', 'Mendes', '0156789012', 'shawn.mendes55@gmail.com', 'No.16, Medan York, Pulau Tikus, 10350 Georgetown, Penang', 'Active'),
('M030', 'Ji Eun', 'Lee', '0109876543', 'lee.ji.eun23@gmail.com', 'No.12, Taman Jindo Lintas, 88400 Kota Kinabalu, Sabah', 'Active'),
('M031', 'Lay', 'Zhang', '0123456789', 'lay.zhang@gmail.com', 'Unit D-12-08, Jalan Tun Dr Awang, Fiera Vista, 11950 Bayan Lepas, Penang', 'Active'),
('M032', 'Victoria', 'Song', '0112345678', 'victoria_song@gmail.com', 'Unit S-5-12, Kenali Apartment, Jalan Raja Perempuan Zainab 2, 16100 Kota Bharu, Kelantan', 'Active'),
('M033', 'Jackson', 'Wang', '0198765432', 'jackson_wang@gmail.com', 'No.5, Taman Lagenda, 09400 Padang Serai, Kedah', 'Active'),
('M034', 'Taeyeon', 'Kim', '0134567890', 'kim.taeyeon@gmail.com', 'No.82, Taman Baiduri, Jalan Baiduri 23, Bnating, 42700 Kuala Langat, Selangor', 'Active'),
('M035', 'Yi Bo', 'Wang', '0145678901', 'wang_yibo@gmail.com', 'No.6, Taman Ira, Jalan Dahlia 9, 01000 Kangar, Perlis', 'Active'),
('M036', 'Zhan', 'Xiao', '0167890123', 'xiao.zhan@gmail.com', 'No.55, Taman Bukit Kayangan, 01000 Kangar, Perlis', 'Active'),
('M037', 'Young Bae', 'Dong', '0178901234', 'dong.young.bae@gmail.com', 'No.43, Tamn Safiah Murni, Bukit Payung, 21600 Marang, Terengganu', 'Active'),
('M038', 'Ji Yong', 'Kwon', '0189012345', 'kwon.ji_yong@gmail.com', 'No.3A, Taman Merbok Melaka, Jalan Mewah 6, 75450 Bukit Katil, Melaka', 'Active'),
('M039', 'Jackson', 'Yee', '0156789012', 'yee_jackson@gmail.com', 'Unit E-18-12, The Apple Apartment, Lorong Haji Bachee, 75450 Melaka Tengah, Melaka', 'Active'),
('M040', 'Garfield', 'Anderson', '0109876543', 'garfield22@gmail.com', 'No.7, Taman Desa Ilmu, 94300 Kota Samarahan, Sarawak', 'Active'),
('M041', 'Ariel', 'Fischer', '0123456789', '0ariel0@gmail.com', 'No.5, Taman Rapat Permai, Jalan Parat Permai, Gunung Rapat, 30594 Ipoh, Perak', 'Active'),
('M042', 'Rapunzel', 'Windsor', '0112345678', 'rapunzel_99@gmail.com', 'No.1, Seri Mahkota Maju, Gambang, 26100 Kuantan, Pahang', 'Active'),
('M043', 'Belle', 'Woods', '0198765432', '38belle38@gmail.com', 'No.3, Taman Riang Ria, 89200 Tuaran, Sabah', 'Active'),
('M044', 'Elsa', 'Nordstrom', '0134567890', 'elsa.9.1@gmail.com', 'No.9, Taman Gemilang, 14000 Bukit Mertajam, Penang', 'Active'),
('M045', 'Anna', 'Nordstrom', '0145678901', '04anna@gmail.com', 'No.43, Jalan Dahlia 26, Taman Dahlia, 80542 Johor Bahru, Johor', 'Active'),
('M046', 'Leonardo', 'DiCaprio', '0167890123', 'leonardo_41@gmail.com', 'No.93, Taman Seri Dermawan, Lorong Tasek Timur 4, Bercham, 30594 Ipoh, Perak', 'Active'),
('M047', 'Will', 'Smith', '0178901234', 'will_smith@gmail.com', 'No.14, Bandar Saujana Putra, Jalan SP 9/17, Bandar Saujana Putra, 42700 Kuala Langat, Selangor', 'Active'),
('M048', 'Chris', 'Hemsworth', '0189012345', 'chris.hemsworth@gmail.com', 'No.1-81, Riveria Bay Apartment, Lorong Riveria 2, 93000 Kuching, Sarawak', 'Active'),
('M049', 'Chris', 'Evans', '0156789012', 'chris_evans.71@gmail.com', 'No.7, Taman Sri Kepayan, 88400 Kota Kinabalu, Sabah', 'Active'),
('M050', 'Eddie', 'Peng', '0109876543', 'eddie_peng@gmail.com', 'No.71, Taman Alam Perdana, Pasir Semut, Binjai, 24300 Kemaman, Terengganu', 'Active')

CREATE TABLE LIBRARIAN (
Librarian_ID nvarchar(50) PRIMARY KEY,
LBR_Name nvarchar(50)
)

INSERT INTO LIBRARIAN
(Librarian_ID, LBR_Name)
VALUES
('L_001', 'Eleanor Vance'),
('L_002', 'Mateo Rivera'),
('L_003', 'Evelyn Wright'),
('L_004', 'Yao Shi Yi'),
('L_005', 'Noah Green')

CREATE TABLE AUTHOR (
Author_ID nvarchar(50) PRIMARY KEY,
AU_Name nvarchar(50)
)

INSERT INTO AUTHOR
(Author_ID, AU_Name)
VALUES
('A001', 'J.K. Rowling'),
('A002', 'Stephen Meyer'),
('A003', 'Suzanne Collins'),
('A004', 'Roald Dahl'),
('A005', 'Rick Riordan'),
('A006', 'Veronica Roth'),
('A007', 'Ransom Riggs'),
('A008', 'Richard Howard'),
('A009', 'Sophie Lark'),
('A010', 'Charles Addams'),
('A011', 'Zoe Quinn'),
('A012', 'Vic Mizzy'),
('A013', 'Alexandra West'),
('A014', 'Woozi'),
('A015', 'S.coups'),
('A016', 'Jeonghan'),
('A017', 'Joshua'),
('A018', 'Hoshi'),
('A019', 'Dino'),
('A020', 'Shanazar Valiyev'),
('A021', 'Robert T. Kiyosaki'),
('A022', 'Marie Curie'),
('A023', 'Anne Frank'),
('A024', 'Louise Heal Kawai'),
('A025', 'Walter Isaacson'),
('A026', 'Erich Schwitzegebel'),
('A027', 'Patrick Stewart'),
('A028', 'Barack Obama')

CREATE TABLE PUBLISHER(
Publisher_ID nvarchar(50) PRIMARY KEY,
PU_Name nvarchar(50),
PU_Address nvarchar(150)
)

INSERT INTO PUBLISHER
(Publisher_ID, PU_Name, PU_Address)
VALUES
('P001', 'Company Bloomsbury', '4, Jalan Pemaju 3, Hicom-glenmarie Industrial Park, 40150 Shah Alam, Selangor'),
('P002', 'Company Woodsland', '12, Jalan DBP, Dolomite Business Park, 68100 Batu Caves, Selangor'),
('P003', 'Company Murcott', 'No. 6, Petaling Jaya, Malaysia, Jalan 51/217, Seksyen 51, 46050 Petaling Jaya, Selangor'),
('P004', 'Company Willington', '63, Lrg Maarof, Bangsar, 59000 Kuala Lumpur, Wilayah Persekutuan Kuala Lumpur'),
('P005', 'Company Osteria', 'No 7-2, Tingkat, 2, Jln Seri Rejang 1, Taman Sri Rampai, 53300 Kuala Lumpur, Federal Territory of Kuala Lumpur'),
('P006', 'Asia Pacific University', 'Jalan Teknologi 5, Taman Teknologi Malaysia, 57000 Kuala Lumpur, Wilayah Persekutuan Kuala Lumpur')
 
CREATE TABLE CATEGORY(
Category_ID nvarchar(50) PRIMARY KEY,
Tag nvarchar(50),
BorrowDuration int,
OverDueFine decimal(10,2)
)


INSERT INTO CATEGORY
(Category_ID, Tag, BorrowDuration, OverDueFine)
VALUES
('C01', 'Yellow', 3, 1),
('C02', 'Red', 1, 3),
('C03', 'Green', 15, 0.5),
('C04', 'Black', 0, 0)

CREATE TABLE BOOK(
ISBN nvarchar(50) PRIMARY KEY,
Category_ID nvarchar(50) FOREIGN KEY REFERENCES Category(Category_ID),
Title nvarchar(100),
Genre nvarchar(50),
Description nvarchar(800),
PublicationDate date
)

INSERT INTO Book
(ISBN, Category_ID, Title, Genre, Description, PublicationDate)
VALUES
('ISBN_0001', 'C03', 'Harry Potter and the Cursed Child', 'Fantasy', 'It was always difficult being Harry Potter, and it isn’t much easier now that he is an overworked employee of the Ministry of Magic, a husband, and a father of three school-age children.', '26 Jun 1997'),
('ISBN_0002', 'C03', 'Harry Potter and the Philosopher’s Stone', 'Fantasy', 'Harry Potter thinks he is an ordinary boy - until he is rescued by an owl, taken to Hogwarts School of Witchcraft and Wizardry, learns to play Quidditch and does battle in a deadly duel. The Reason ... HARRY POTTER IS A WIZARD!', '7 Feb 1998'),
('ISBN_0003', 'C03', 'Harry Potter and the Chamber of Secrets', 'Fantasy', 'Ever since Harry Potter had come home for the summer, the Dursleys had been so mean and hideous that all Harry wanted was to get back to the Hogwarts School for Witchcraft and Wizardry. But just as he’s packing his bags, Harry receives a warning from a strange impish creature who says that if Harry returns to Hogwarts, disaster will strike.', '7 Aug 1999'),
('ISBN_0004', 'C03', 'Harry Potter and the Prisoner of Azkaban', 'Fantasy', 'Harry Potter, along with his best friends, Ron and Hermione, is about to start his third year at Hogwarts School of Witchcraft and Wizardry. Harry can’t wait to get back to school after the summer holidays. Who wouldn’t if they lived with the horrible Dursleys?) But when Harry gets to Hogwarts, the atmosphere is tense. There’s an escaped mass murderer on the loose, and the sinister prison guards of Azkaban have been called in to guard the school...', '7 Aug 2000'),
('ISBN_0005', 'C03', 'Harry Potter and the Goblet of Fire', 'Fantasy', 'It is the summer holidays and soon Harry Potter will be starting his fourth year at Hogwarts School of Witchcraft and Wizardry. Harry is counting the days: there are new spells to be learnt, more Quidditch to be played, and Hogwarts castle to continue exploring. But Harry needs to be careful - there are unexpected dangers lurking...', '21 Jun 2003'),
('ISBN_0006', 'C03', 'Harry Potter and the Order of the Phoenix', 'Fantasy', 'Harry Potter is about to start his fifth year at Hogwarts School of Witchcraft and Wizardry. Unlike most schoolboys, Harry never enjoys his summer holidays, but this summer is even worse than usual. The Dursleys, of course, are making his life a misery, but even his best friends, Ron and Hermione, seem to be neglecting him.', '16 Jul 2005'),
('ISBN_0007', 'C03', 'Harry Potter and the Half-Blood Prince', 'Fantasy', 'It is the middle of the summer, but there is an unseasonal mist pressing against the windowpanes. Harry Potter is waiting nervously in his bedroom at the Dursleys’s house in Privet Drive for a visit from Professor Dumbledore himself.', '21 Jul 2007'),
('ISBN_0008', 'C03', 'Harry Potter and the Deathly Hallows', 'Fantasy', 'Harry has been burdened with a dark, dangerous and seemingly impossible task: that of locating and destroying Voldemort’s remaining Horcruxes. Never has Harry felt so alone, or faced a future so full of shadows.', '31 Jul 2016'),
('ISBN_0009', 'C03', 'Twilight, Book 1 : Twilight', 'Fantasy', 'About three things I was absolutely positive. First, Edward was a vampire. Second, there was a part of him - and I didn’t know how dominant that part might be—that thirsted for my blood. And third, I was unconditionally and irrevocably in love with him.', '27 Sep 2005'),
('ISBN_0010', 'C03', 'Twilight/Life and Death', 'Fantasy', 'Celebrate the tenth anniversary of Twilight! This special double-feature book includes the classic novel, Twilight, and a bold and surprising reimagining, Life and Death, by Stephenie Meyer.', '10 Jun 2015'),
('ISBN_0011', 'C03', 'New Moon', 'Fantasy', 'In New Moon, Stephanie Meyer delivers another irresistible combination of romance and suspense with a supernatural spin. passionate, riveting, and full of surprising twists and turns, this vampire love saga is well on its way to literary immortality.', '21 Aug 2006'),
('ISBN_0012', 'C03', 'Eclipse', 'Fantasy', 'As Seattle is ravaged by a string of mysterious killings and a malicious vampire continues her quest for revenge, Bella once again finds herself surrounded by danger. In the midst of it all, she is forced to choose between her love for Edward and her friendship with Jacob - knowing that her decision has the potential to ignite the ageless struggle between vampire and werewolf.', '8 Jul 2007'),
('ISBN_0013', 'C03', 'The Short Second Life of Bree Tanner', 'Fantasy', 'In another irresistible combination of danger, mystery, and romance, Stephenie Meyer tells the devastating story of the newborn army as they prepare to close in on Bella Swan and the Cullens, following their encounter to its unforgettable conclusion.', '6 May 2010'),
('ISBN_0014', 'C03', 'Breaking Dawn', 'Fantasy', 'THE ASTONISHING, BREATHLESSLY anticipated conclusion to the Twilight Saga, Breaking Dawn illuminates the secrets and mysteries of this spellbinding romantic epic that has entranced millions.', '8 Feb 2008'),
('ISBN_0015', 'C03', 'The Ballad of Songbirds and Snakes', 'Science fiction', 'It is the morning of the reaping that will kick off the tenth annual Hunger Games. In the Capital, eighteen-year-old Coriolanus Snow is preparing for his one shot at glory as a mentor in the Games. The once-mighty house of Snow has fallen on hard times, its fate hanging on the slender chance that Coriolanus will be able to outcharm, outwit, and outmaneuver his fellow students to mentor the winning tribute.', '19 May 2020'),
('ISBN_0016', 'C03', 'The Hunger Games', 'Science fiction', 'Sixteen-year-old Katniss Everdeen, who lives alone with her mother and younger sister, regards it as a death sentence when she steps forward to take her sister’s place in the Games. But Katniss has been close to dead before—and survival, for her, is second nature. Without really meaning to, she becomes a contender. But if she is to win, she will have to start making choices that weight survival against humanity and life against love.', '14 Sep 2008'),
('ISBN_0017', 'C03', 'Catching Fire', 'Science fiction', 'In Catching Fire, the second novel of the Hunger Games trilogy, Suzanne Collins continues the story of Katniss Everdeen, testing her more than ever before . . . and surprising readers at every turn.', '9 Jan 2009'),
('ISBN_0018', 'C03', 'Mockingjay', 'Science fiction', 'The success of the rebellion hinges on Katniss’s willingness to be a pawn, to accept responsibility for countless lives, and to change the course of the future of Panem. To do this, she must put aside her feelings of anger and distrust. She must become the rebels’ Mockingjay — no matter what the personal cost.', '24 Aug 2010'),
('ISBN_0019', 'C03', 'Charlie and the Chocolate Factory', 'Fairy tale', 'Charlie Bucket’s wonderful adventure begins when he finds one of Mr. Willy Wonka’s precious Golden Tickets and wins a whole day inside the mysterious chocolate factory. Little does he know the surprises that are in store for him!', '6 May 1964'),
('ISBN_0020', 'C03', 'The Lightning Thief', 'Fantasy', 'Percy Jackson is a good kid, but he can’t seem to focus on his schoolwork or control his temper. And lately, being away at boarding school is only getting worse - Percy could have sworn his pre-algebra teacher turned into a monster and tried to kill him. When Percy’s mom finds out, she knows it’s time that he knew the truth about where he came from, and that he go to the one place he’ll be safe.', '28 Jun 2005'),
('ISBN_0021', 'C03', 'The Sea of Monsters', 'Fantasy', 'Now Percy and his friends - Grover, Annabeth, and Tyson must retrieve the Golden Fleece from the Island of the Cyclopes by the end of the summer or Camp Half-Blood will be destroyed. But first, Percy will learn a stunning new secret about his family - one that makes him question whether being claimed as Poseidon’s son is an honor or simply a cruel joke.', '4 Jan 2006'), 
('ISBN_0022', 'C03', 'The Titan’s Curse', 'Fantasy', 'But when you’re the son of a Greek god, it happens. And now my friend Annabeth is missing, a goddess is in chains and only five half-blood heroes can join the quest to defeat the doomsday monster.', '4 Jan 2007'),
('ISBN_0023', 'C03', 'The Battle of the Labyrinth', 'Fantasy', 'In this fourth installment of the blockbuster series, time is running out as war between the Olympians and the evil Titan lord Kronos draws near. Even the safe haven of Camp Half-Blood grows more vulnerable by the minute as Kronos’s army prepares to invade its once impenetrable borders. To stop the invasion, Percy and his demigod friends must set out on a quest through the Labyrinth - a sprawling underground world with stunning surprises at every turn.', '5 Jun 2008'),
('ISBN_0024', 'C03', 'The Last Olympian', 'Fantasy', 'In this momentous final book in the New York Times best-selling series, the long-awaited prophecy surrounding Percy’s sixteenth birthday unfolds. And as the battle for Western civilization rages on the streets of Manhattan, Percy faces a terrifying suspicion that he may be fighting against his own fat', '5 May 2009'),
('ISBN_0025', 'C02', 'Divergent', 'Fiction', 'In Beatrice Prior’s dystopian Chicago world, society is divided into five factions, each dedicated to the cultivation of a particular virtue—Candor (the honest), Abnegation (the selfless), Dauntless (the brave), Amity (the peaceful), and Erudite (the intelligent). On an appointed day of every year, all sixteen-year-olds must select the faction to which they will devote the rest of their lives. For Beatrice, the decision is between staying with her family and being who she really is—she can’t have both. So she makes a choice that surprises everyone, including herself.', '25 Apr 2011'),
('ISBN_0026', 'C02', 'Insurgent', 'Fiction', 'New York Times bestselling author Veronica Roth’s much-anticipated second book of the dystopian DIVERGENT series is another intoxicating thrill ride of a story, rich with hallmark twists, heartbreaks, romance, and powerful insights about human nature.', '5 Jan 2012'),
('ISBN_0027', 'C02', 'Allegiant', 'Fiction', 'Told from a riveting dual perspective, ALLEGIANT, by #1 New York Times best-selling author Veronica Roth, brings the DIVERGENT series to a powerful conclusion while revealing the secrets of the dystopian world that has captivated millions of readers in DIVERGENT and INSURGENT.', '22 Oct 2013'),
('ISBN_0028', 'C03', 'Miss Peregrine’s Home for Peculiar Children', 'Fiction', 'A mysterious island. An abandoned orphanage. A strange collection of very curious photographs. It all waits to be discovered in Miss Peregrine’s Home for Peculiar Children, an unforgettable novel that mixes fiction and photography in a thrilling reading experience. As our story opens, a horrific family tragedy sets sixteen-year-old Jacob journeying to a remote island off the coast of Wales, where he discovers the crumbling ruins of Miss Peregrine’s Home for Peculiar Children. As Jacob explores its abandoned bedrooms and hallways, it becomes clear that the children were more than just peculiar.', '6 Jul 2011'),
('ISBN_0029', 'C01', 'The Little Prince', 'Children', 'A pilot stranded in the desert awakes one morning to see, standing before him, the most extraordinary little fellow. "Please," asks the stranger, "draw me a sheep." And the pilot realizes that when life’s events are too difficult to understand, there is no choice but to succumb to their mysteries. He pulls out pencil and paper... And thus begins this wise and enchanting fable that, in teaching the secret of what is really important in life, has changed forever the world for its readers.', '4 Jun 1943'), 
('ISBN_0030', 'C01', 'Anastasia', 'Fantasy', 'Anastasia is the princess no one needs: the fourth daughter born to an emperor without a son, and the only royal lacking a magical gift.', '12 Jun 2022'),
('ISBN_0031', 'C01', 'The Addams Family: An Evilution', 'Children', 'While searching the Addams library for the creepiest grimoire, Wednesday Addams discovers a mysterious tome that promises true empowerment to the young woman who wields it. Wednesday decides to complete the dark rituals hidden within this Eleventeen magazine—and achieve ultimate power.', '1 Jan 2010'),
('ISBN_0032', 'C01', 'Addams Family: The Bodies Issue', 'Children', 'The Addams An Evilution is the first book to trace The Addams Family history, presenting more than 200 cartoons created by Charles Addams (American, 1912-1988) throughout his prolific career; many have never been published before.', '11 Jun 2019'), 
('ISBN_0033', 'C01', 'The Addams Family: An Original Picture Book: Includes Lyrics to the Iconic Song!', 'Children', 'With original lyrics, this is not only a hauntingly good picture book for young ones, but also as a beautiful keepsake for fans of all ages! The Addams family isn’t your typical American family. Together, Gomez, Morticia, Wednesday, Pugsley, Mad Uncle Fester, and Grandma are an eccentric clan who delight in the macabre and are unaware that people find them a bit different than the rest of the neighborhood.', '3 Sep 2019'),
('ISBN_0034', 'C01', 'The Addams Family: Meet the Family', 'Children', 'The Addams family isn’t your typical American family. Together, Gomez, Morticia, Wednesday, Pugsley, Mad Uncle Fester, and Grandma are an eccentric clan who delight in the macabre and are unaware that people find them a bit different than the rest of the neighborhood.', '3 Sep 2019'),
('ISBN_0035', 'C04', 'Final Year Project – Woozi', 'Reference', 'Impact of Big Data. Big data refers to large volumes of structured and unstructured data that inundate businesses and organizations on a day-to-day basis. This data comes from a multitude of sources including business transactions, social media, sensors, and other digital interactions.', '17 Apr 2022'),
('ISBN_0036', 'C04', 'Final Year Project - S.coups', 'Reference', 'Exploring the Transformative Influence of Computer Science in Malaysia. Through research and analysis, we had explore various dimensions of how computer science has shaped and continues to shape Malaysia’s development trajectory.', '11 Sep 2022'),
('ISBN_0037', 'C04', 'Final Year Project – Jeonghan', 'Reference', 'Revolutionizing Healthcare: The Role of Technology in Malaysia. This assignment delves into the transformative impact of technology on the healthcare sector in Malaysia.', '10 Aug 2020'),
('ISBN_0038', 'C04', 'Final Year Project – Joshua', 'Reference', 'Digital Renaissance: Exploring the Fusion of Art and Technology in Malaysia. This assignment invites students to investigate the dynamic intersection of art and technology within the cultural landscape of Malaysia.', '11 Sep 2022'),
('ISBN_0039', 'C04', 'Final Year Project – Hoshi', 'Reference', 'The Intersection of Technology and Psychology: Exploring Digital Mental Health Solutions in Malaysia. This assignment delves into the evolving landscape of digital mental health solutions and their impact on psychology in Malaysia.', '6 Sep 2021'),
('ISBN_0040', 'C04', 'Final Year Project – Dino', 'Reference', 'Advancing Mobility: The Role of Technology in Transforming Transportation in Malaysia. This assignment explores the transformative impact of technology on transportation systems and infrastructure in Malaysia.', '23 Apr 2021'),
('ISBN_0041', 'C04', 'Final Year Project – Shanazar Valiyev', 'Reference', 'Early Childhood. Early childhood refers to the period of human development from birth to around the age of eight. It is a critical phase characterized by rapid growth and learning across various domains, including physical, cognitive, social, and emotional development.', '10 Aug 2020'),
('ISBN_0042', 'C01', 'Rich Dad, Poor Dad', 'Business', 'A mini abridgement of the #1 Personal Finance book of all time, Wisdom from Rich Dad Poor Dad tells the story of Robert Kiyosaki and his two dads -- his real father and the father of his best friend, his rich dad - and the ways in which both men shaped his thoughts about investing. You don’t need to earn a high income to be rich - find out the difference between working for money and having your money work for you.', '8 Apr 1997'),
('ISBN_0043', 'C02', 'The Discovery of Radium. Research on Radioactive Substances', 'Science', 'Marie Skłodowska-Curie, (1867-1934) is a Polish-French physicist and chemist. She received 2 Nobel prizes, one in 1903 with her husband for the discovery of Radium and another one in 1911 for the discovery of the polonium. During her visit at Vassar College in May 1921, she gave a short account of her early work about radium.', '9 Apr 2020'),
('ISBN_0044', 'C01', 'The Diary of a Young Girl', 'Autobiography', 'After the Nazis occupied Holland in 1942, a thirteen-year-old Jewish girl and her family fled their home in Amsterdam and went into hiding. Next two years, until their whereabouts were betrayed to the Gestapo, Franks and another family lived cloistered in the “Secret Annexe” of an old office building. Cut off from the outside world, they faced hunger, boredom, the constant cruelties of living in confined quarters, the ever-present threat of discovery and death. In her diary Anne Frank recorded vivid impressions of her experiences during this period. By turns thoughtful, moving, and surprisingly humorous, her account offers a fascinating commentary on human courage and frailty and a compelling self-portrait of a sensitive and spirited young woman whose promise was tragically cut short.', '1 Jan 1947'),
('ISBN_0045', 'C03', 'A Quiet Place', 'Mystery', 'While on a business trip to Kobe, Tsuneo Asai receives the news that his wife Eiko has died of a heart attack. Eiko had a heart condition so the news of her death wasn’t totally unexpected. But the circumstances of her demise left Tsuneo, a softly-spoken government bureaucrat, perplexed. How did it come about that his wife—who was shy and withdrawn, and only left their house twice a week to go to haiku meetings—ended up dead in a small shop in a shady Tokyo neighborhood?', '1 Jun 1975'),
('ISBN_0046', 'C02', 'Steve Jobs', 'Biography', 'Based on more than forty interviews with Steve Jobs conducted over two years--as well as interviews with more than 100 family members, friends, adversaries, competitors, and colleagues--Walter Isaacson has written a riveting story of the roller-coaster life and searingly intense personality of a creative entrepreneur whose passion for perfection and ferocious drive revolutionized six industries: personal computers, animated movies, music, phones, tablet computing, and digital publishing. Isaacson’s portrait touched millions of readers.', '1 Oct 2011'),
('ISBN_0047', 'C02', 'Einstein: His Life and Universe', 'Biography', 'Einstein was a rebel and nonconformist from boyhood days, and these character traits drove both his life and his science. In this narrative, Walter Isaacson explains how his mind worked and the mysteries of the universe that he discovered.', '10 Apr 2007'),
('ISBN_0048', 'C01', 'The Weirdness of the World', 'Philosophy', 'How all philosophical explanations of human consciousness and the fundamental structure of the cosmos are bizarre—and why that’s a good thing? Do we live inside a simulated reality or a pocket universe embedded in a larger structure about which we know virtually nothing?', '16 Jan 2024'),
('ISBN_0049', 'C01', 'Making It So', 'Biography', 'From his acclaimed stage triumphs to his legendary onscreen work in the Star Trek and X-Men franchises, Sir Patrick Stewart has captivated audiences around the world and across multiple generations with his indelible command of stage and screen. Now, he presents his long-awaited memoir, Making It So, a revealing portrait of an artist whose astonishing life—from his humble beginnings in Yorkshire, England, to the heights of Hollywood and worldwide acclaim—proves a story as exuberant, definitive, and enduring as the author himself.', '3 Oct 2023'),
('ISBN_0050', 'C01', 'A Promised Land', 'Biography', 'A riveting, deeply personal account of history in the making, from the president who inspired us to believe in the power of democracy', '17 Nov 2007')

CREATE TABLE BOOK_COPY (
BookCopy_ID nvarchar(50) PRIMARY KEY,
ISBN nvarchar(50) FOREIGN KEY REFERENCES BOOK(ISBN),
AvailabilityStatus nvarchar(10)
)

INSERT INTO BOOK_COPY
(BookCopy_ID, ISBN, AvailabilityStatus)
VALUES
('BC_0001', 'ISBN_0001', 'Available'),
('BC_0002', 'ISBN_0001', 'Available'),
('BC_0003', 'ISBN_0001', 'Available'),
('BC_0004', 'ISBN_0002', 'Available'),
('BC_0005', 'ISBN_0002', 'Available'),
('BC_0006', 'ISBN_0002', 'On Loan'),
('BC_0007', 'ISBN_0003', 'On Loan'),
('BC_0008', 'ISBN_0003', 'Available'),
('BC_0009', 'ISBN_0003', 'On Loan'),
('BC_0010', 'ISBN_0004', 'Available'),
('BC_0011', 'ISBN_0004', 'Available'),
('BC_0012', 'ISBN_0004', 'Available'),
('BC_0013', 'ISBN_0005', 'Available'),
('BC_0014', 'ISBN_0005', 'On Loan'),
('BC_0015', 'ISBN_0005', 'Available'),
('BC_0016',	'ISBN_0006', 'Available'),
('BC_0017', 'ISBN_0006', 'Available'),
('BC_0018', 'ISBN_0006', 'Available'),
('BC_0019', 'ISBN_0007', 'Available'),
('BC_0020', 'ISBN_0007', 'Available'),
('BC_0021', 'ISBN_0007', 'Available'),
('BC_0022', 'ISBN_0008', 'Available'),
('BC_0023', 'ISBN_0008', 'Available'),
('BC_0024', 'ISBN_0008', 'Available'),
('BC_0025', 'ISBN_0009', 'Available'),
('BC_0026', 'ISBN_0009', 'Available'),
('BC_0027', 'ISBN_0010', 'Available'),
('BC_0028', 'ISBN_0010', 'Available'),
('BC_0029', 'ISBN_0011', 'Available'),
('BC_0030', 'ISBN_0011', 'Available'),
('BC_0031', 'ISBN_0012', 'Available'),
('BC_0032', 'ISBN_0012', 'Available'),
('BC_0033', 'ISBN_0013', 'Available'),
('BC_0034', 'ISBN_0013', 'On Loan'),
('BC_0035', 'ISBN_0014', 'Available'),
('BC_0036', 'ISBN_0014', 'Available'),
('BC_0037', 'ISBN_0015', 'Available'),
('BC_0038',	'ISBN_0015', 'Available'),
('BC_0039', 'ISBN_0016', 'Available'),
('BC_0040', 'ISBN_0016', 'Available'),
('BC_0041', 'ISBN_0017', 'Available'),
('BC_0042', 'ISBN_0017', 'Available'),
('BC_0043', 'ISBN_0018', 'Available'),
('BC_0044', 'ISBN_0018', 'Available'),
('BC_0045', 'ISBN_0019', 'Available'),
('BC_0046', 'ISBN_0019', 'Available'),
('BC_0047', 'ISBN_0020', 'Available'),
('BC_0048', 'ISBN_0020', 'Available'),
('BC_0049', 'ISBN_0021', 'Available'),
('BC_0050', 'ISBN_0021', 'Available'),
('BC_0051', 'ISBN_0022', 'Available'),
('BC_0052', 'ISBN_0022', 'Available'),
('BC_0053', 'ISBN_0022', 'Available'),
('BC_0054', 'ISBN_0023', 'Available'),
('BC_0055', 'ISBN_0023', 'Available'),
('BC_0056', 'ISBN_0024', 'Available'),
('BC_0057', 'ISBN_0024', 'Available'),
('BC_0058',	'ISBN_0025', 'Available'),
('BC_0059', 'ISBN_0025', 'Available'),
('BC_0060',	'ISBN_0026', 'Available'),
('BC_0061', 'ISBN_0026', 'Available'),
('BC_0062', 'ISBN_0027', 'Available'),
('BC_0063', 'ISBN_0027', 'On Loan'),
('BC_0064',	'ISBN_0028', 'Available'),
('BC_0065', 'ISBN_0028', 'Available'),
('BC_0066', 'ISBN_0029', 'Available'),
('BC_0067', 'ISBN_0029', 'Available'),
('BC_0068', 'ISBN_0030', 'Available'),
('BC_0069', 'ISBN_0030', 'Available'),
('BC_0070', 'ISBN_0031', 'On Loan'),
('BC_0071', 'ISBN_0031', 'Available'),
('BC_0072', 'ISBN_0032', 'Available'),
('BC_0073', 'ISBN_0032', 'Available'),
('BC_0074', 'ISBN_0033', 'Available'),
('BC_0075', 'ISBN_0033', 'Available'),
('BC_0076', 'ISBN_0034', 'Available'),
('BC_0077', 'ISBN_0034', 'Available'),
('BC_0078', 'ISBN_0035', 'Available'),
('BC_0079', 'ISBN_0036', 'Available'),
('BC_0080', 'ISBN_0037', 'Available'),
('BC_0081', 'ISBN_0038', 'Available'),
('BC_0082', 'ISBN_0039', 'Available'),
('BC_0083', 'ISBN_0040', 'Available'),
('BC_0084', 'ISBN_0041', 'Available'),
('BC_0085',	'ISBN_0042', 'Available'),
('BC_0086',	'ISBN_0042', 'Available'),
('BC_0087', 'ISBN_0043', 'Available'),
('BC_0088',	'ISBN_0043', 'Available'),
('BC_0089',	'ISBN_0044', 'Available'),
('BC_0090',	'ISBN_0044', 'Available'),
('BC_0091',	'ISBN_0045', 'Available'),
('BC_0092',	'ISBN_0045', 'Available'),
('BC_0093',	'ISBN_0046', 'Available'),
('BC_0094', 'ISBN_0046', 'Available'),
('BC_0095',	'ISBN_0047', 'Available'),
('BC_0096',	'ISBN_0047', 'Available'),
('BC_0097',	'ISBN_0048', 'Available'),
('BC_0098',	'ISBN_0048', 'On Loan'),
('BC_0099',	'ISBN_0049', 'Available'),
('BC_0100',	'ISBN_0049', 'Available'),
('BC_0101',	'ISBN_0050', 'Available'),
('BC_0102',	'ISBN_0050', 'Available'),
('BC_0103',	'ISBN_0050', 'Available')

CREATE TABLE BORROW (
Borrow_ID nvarchar(50) PRIMARY KEY,
BorrowDate date, 
Member_ID nvarchar(50) FOREIGN KEY REFERENCES MEMBER(Member_ID),
Librarian_ID nvarchar(50) FOREIGN KEY REFERENCES LIBRARIAN(Librarian_ID)
)

INSERT INTO BORROW
(Borrow_ID, BorrowDate, Member_ID, Librarian_ID)
VALUES
('B001', '20 Oct 2023', 'M001',	'L_002'),
('B002', '20 Oct 2023',	'M002',	'L_002'),
('B003', '20 Oct 2023',	'M010',	'L_003'),
('B004', '20 Oct 2023',	'M005',	'L_002'),
('B005', '26 Oct 2023',	'M048',	'L_002'),
('B006', '26 Oct 2023',	'M033',	'L_001'),
('B007', '26 Oct 2023',	'M028',	'L_001'),
('B008', '30 Oct 2023',	'M003',	'L_003'),
('B009', '30 Oct 2023',	'M021', 'L_002'),
('B010', '30 Oct 2023',	'M024',	'L_001'),
('B011', '30 Oct 2023',	'M027',	'L_003'),
('B012', '3 Nov 2023', 'M030', 'L_004'),
('B013', '3 Nov 2023', 'M002',	'L_005'),
('B014', '3 Nov 2023', 'M003',	'L_002'),
('B015', '6 Nov 2023', 'M012',	'L_005'),
('B016', '10 Nov 2023', 'M013',	'L_004'),
('B017', '12 Nov 2023',	'M014', 'L_004'),
('B018', '15 Nov 2023',	'M004', 'L_001'),
('B019', '20 Nov 2023',	'M005',	'L_003'),
('B020', '20 Nov 2023',	'M006',	'L_004'),
('B021', '20 Nov 2023',	'M007',	'L_003'),
('B022', '20 Nov 2023',	'M022',	'L_001'),
('B023', '20 Nov 2023',	'M023',	'L_003'),
('B024', '23 Nov 2023',	'M001',	'L_005'),
('B025', '23 Nov 2023',	'M049',	'L_005'),
('B026', '23 Nov 2023',	'M046',	'L_003'),
('B027', '29 Nov 2023',	'M038',	'L_004'),
('B028', '8 Dec 2023',	'M034',	'L_001'),
('B029', '8 Dec 2023',	'M009',	'L_002'),
('B030', '8 Dec 2023',	'M042',	'L_003'),
('B031', '14 Dec 2023',	'M031',	'L_004'),
('B032', '16 Dec 2023',	'M012',	'L_001'),
('B033', '18 Dec 2023',	'M026',	'L_001'),
('B034', '24 Dec 2023',	'M035', 'L_002'),
('B035', '24 Dec 2023',	'M036',	'L_004'),
('B036', '24 Dec 2023',	'M008',	'L_002'),
('B037', '30 Dec 2023',	'M050',	'L_003'),
('B038', '7 Jan 2024',	'M029',	'L_005'),
('B039', '10 Jan 2024',	'M041',	'L_001'),
('B040', '18 Jan 2024',	'M011',	'L_005'),
('B041', '27 Jan 2024',	'M015',	'L_003'),
('B042', '13 Feb 2024',	'M040',	'L_002'),
('B043', '20 Feb 2024',	'M009',	'L_005'),
('B044', '22 Feb 2024',	'M045',	'L_001'),
('B045', '22 Feb 2024',	'M025',	'L_001'),
('B046', '26 Feb 2024',	'M032',	'L_002'),
('B047', '1 Mar 2024',	'M044',	'L_003'),
('B048', '3 Mar 2024',	'M045',	'L_003'),
('B049', '5 Mar 2024',	'M037', 'L_005'),
('B050', '5 Mar 2024',	'M047',	'L_005')


CREATE TABLE BORROW_BOOKCOPY (
Borrow_ID nvarchar(50) FOREIGN KEY REFERENCES BORROW(Borrow_ID),
BookCopy_ID nvarchar(50) FOREIGN KEY REFERENCES BOOK_COPY(BookCopy_ID),
ReturnDate date,
DueDate date,
OverDue int,
FineAmount decimal(10, 2),
PaymentDate date,
PaymentStatus nvarchar(10),
PRIMARY KEY (Borrow_ID, BookCopy_ID)
)

INSERT INTO BORROW_BOOKCOPY
(Borrow_ID, BookCopy_ID, ReturnDate, DueDate, OverDue, FineAmount, PaymentDate, PaymentStatus)
VALUES
('B001', 'BC_0001',	'2023-11-05', '2023-11-04',	1,	0.5, '2023-11-05', 'Paid'),
('B001', 'BC_0004',	'2023-11-05', '2023-11-04',	1,	0.5, '2023-11-05', 'Paid'),
('B001', 'BC_0018',	'2023-11-05', '2023-11-04',	1,	0.5, '2023-11-05', 'Paid'),
('B002', 'BC_0008',	'2023-11-04', '2023-11-04',	0,	0, NULL, 'No Fee'),
('B002', 'BC_0022',	'2023-11-04', '2023-11-04',	0,	0, NULL, 'No Fee'),
('B002', 'BC_0038',	'2023-11-04', '2023-11-04',	0,	0, NULL, 'No Fee'),
('B003', 'BC_0051',	'2023-11-04', '2023-11-04',	0,	0, NULL, 'No Fee'),
('B003', 'BC_0042',	'2023-11-05', '2023-11-04',	1,	0.5, '2023-11-05', 'Paid'),
('B004', 'BC_0029',	'2023-11-04', '2023-11-04',	0,	0, NULL, 'No Fee'),
('B004', 'BC_0035',	'2023-11-05', '2023-11-04',	1,	0.5, '2023-11-05', 'Paid'),
('B005', 'BC_0045',	'2023-11-10', '2023-11-10',	0,	0, NULL, 'No Fee'),
('B006', 'BC_0059',	'2023-10-25', '2023-10-27',	0,	0, NULL, 'No Fee'),
('B007', 'BC_0064',	'2023-11-11', '2023-11-10',	1,	0.5, '2023-11-11', 'Paid'),
('B007', 'BC_0066',	'2023-10-30', '2023-10-29',	1,	1, '2023-10-30', 'Paid'),
('B007', 'BC_0073',	'2023-10-30', '2023-10-29',	1,	1, '2023-10-30', 'Paid'),
('B007', 'BC_0085',	'2023-10-30', '2023-10-29',	1,	1, '2023-10-30', 'Paid'),
('B008', 'BC_0011',	'2023-11-14', '2023-11-14',	0,	0, NULL, 'No Fee'),
('B009', 'BC_0013',	'2023-11-14', '2023-11-14',	0,	0, NULL, 'No Fee'),
('B010', 'BC_0024',	'2023-11-14', '2023-11-14',	0,	0, NULL, 'No Fee'),
('B011', 'BC_0040',	'2023-11-16', '2023-11-14',	2,	1, '2023-11-16', 'Paid'),
('B011', 'BC_0049',	'2023-11-14', '2023-11-14',	0,	0, NULL, 'No Fee'),
('B012', 'BC_0076',	'2023-11-06', '2023-11-06',	0,	0, NULL, 'No Fee'),
('B013', 'BC_0089',	'2023-11-06', '2023-11-06',	0,	0, NULL, 'No Fee'),
('B014', 'BC_0095',	'2023-11-04', '2023-11-04',	0,	0, NULL, 'No Fee'),
('B015', 'BC_0096',	'2023-11-07', '2023-11-07',	0,	0, NULL, 'No Fee'),
('B016', 'BC_0092',	'2023-11-23', '2023-11-25',	0,	0, NULL, 'No Fee'),
('B017', 'BC_0103',	'2023-11-15', '2023-11-15',	0,	0, NULL, 'No Fee'),
('B018', 'BC_0054',	'2023-11-30', '2023-11-30',	0,	0, NULL, 'No Fee'),
('B018', 'BC_0057',	'2023-11-30', '2023-11-30',	0,	0, NULL, 'No Fee'),
('B018', 'BC_0062',	'2023-11-15', '2023-11-16',	0,	0, NULL, 'No Fee'),
('B019', 'BC_0006',	NULL, '2023-12-05',	NULL, NULL, NULL, 'Overdue'),
('B020', 'BC_0016',	'2023-12-05', '2023-12-05',	0,	0, NULL, 'No Fee'),
('B021', 'BC_0025',	'2023-12-05', '2023-12-05',	0,	0, NULL, 'No Fee'),
('B022', 'BC_0042',	'2023-12-05', '2023-12-05',	0,	0, NULL, 'No Fee'),
('B023', 'BC_0047',	'2023-12-05', '2023-12-05',	0,	0, NULL, 'No Fee'),
('B024', 'BC_0070',	NULL, '2023-11-26',	NULL, NULL, NULL, 'Overdue'),
('B025', 'BC_0036',	'2023-12-08', '2023-12-08',	0,	0, NULL, 'No Fee'),
('B025', 'BC_0053',	'2023-12-08', '2023-12-08',	0,	0, NULL, 'No Fee'),
('B025', 'BC_0067',	'2023-11-26', '2023-11-26',	0,	0, NULL, 'No Fee'),
('B026', 'BC_0087',	'2023-11-26', '2023-11-24',	2,	2, '2023-11-26', 'Paid'),
('B027', 'BC_0102',	'2023-12-02', '2023-12-02',	0,	0, NULL, 'No Fee'),
('B028', 'BC_0097',	'2023-12-11', '2023-12-11',	0,	0, NULL, 'No Fee'),
('B029', 'BC_0068',	'2023-12-09', '2023-12-09',	0,	0, NULL, 'No Fee'),
('B030', 'BC_0021',	'2023-12-23', '2023-12-23',	0,	0, NULL, 'No Fee'),
('B031', 'BC_0022',	'2023-12-29', '2023-12-29',	0,	0, NULL, 'No Fee'),
('B032', 'BC_0031',	'2023-12-30', '2023-12-31',	0,	0, NULL, 'No Fee'),
('B033', 'BC_0020',	'2024-01-02', '2024-01-02',	0,	0, NULL, 'No Fee'),
('B033', 'BC_0023',	'2024-01-02', '2024-01-02',	0,	0, NULL, 'No Fee'),
('B034', 'BC_0002',	'2024-01-09', '2024-01-08',	1,	0.5, '2024-01-09', 'Paid'),
('B035', 'BC_0010',	'2024-01-08', '2024-01-08',	0,	0, NULL, 'No Fee'),
('B036', 'BC_0027',	'2024-01-09', '2024-01-08',	1,	0.5, '2024-01-09', 'Paid'),
('B037', 'BC_0052',	'2024-01-14', '2024-01-14',	0,	0, NULL, 'No Fee'),
('B038', 'BC_0094',	'2024-01-08', '2024-01-08',	0,	0, NULL, 'No Fee'),
('B039', 'BC_0061',	'2024-01-11', '2024-01-11',	0,	0, NULL, 'No Fee'),
('B040', 'BC_0072',	'2024-01-20', '2024-01-21',	0,	0, NULL, 'No Fee'),
('B041', 'BC_0075',	'2024-01-30', '2024-01-30',	0,	0, NULL, 'No Fee'),
('B042', 'BC_0090',	'2024-02-16', '2024-02-16',	0,	0, NULL, 'No Fee'),
('B043', 'BC_0101',	'2024-02-23', '2024-02-23',	0,	0, NULL, 'No Fee'),
('B044', 'BC_0096',	'2024-02-23', '2024-02-23',	0,	0, NULL, 'No Fee'),
('B045', 'BC_0009',	NULL, '2024-03-08', NULL, NULL,	NULL, 'Overdue'),
('B046', 'BC_0014',	NULL, '2024-03-13',	NULL, NULL,	NULL, 'Overdue'),
('B047', 'BC_0034',	NULL, '2024-03-16', NULL, NULL,	NULL, 'Overdue'),
('B048', 'BC_0063',	NULL, '2024-03-04',	NULL, NULL,	NULL, 'Overdue'),
('B049', 'BC_0098',	NULL, '2024-03-08',	NULL, NULL,	NULL, 'Overdue'),
('B050', 'BC_0007',	NULL, '2024-03-20',	NULL, NULL,	NULL, 'Overdue')

CREATE TABLE RESERVATION (
Reservation_ID nvarchar(50) PRIMARY KEY,
ReservationDate date,
Member_ID nvarchar(50) FOREIGN KEY REFERENCES MEMBER(Member_ID)
)

INSERT INTO RESERVATION
(Reservation_ID, ReservationDate, Member_ID)
VALUES
('R001', '23 Feb 2024',	'M025'),
('R002', '28 Feb 2023',	'M032'),
('R003', '3 Mar 2023', 'M044'),
('R004', '8 Mar 2024', 'M045'),
('R005', '10 Mar 2024',	'M037'),
('R006', '11 Mar 2024',	'M047')

CREATE TABLE RESERVATION_BOOKCOPY (
Reservation_ID nvarchar(50) FOREIGN KEY REFERENCES RESERVATION(Reservation_ID),
BookCopy_ID nvarchar(50) FOREIGN KEY REFERENCES BOOK_COPY(BookCopy_ID),
PRIMARY KEY (Reservation_ID, BookCopy_ID)
)

INSERT INTO RESERVATION_BOOKCOPY
(Reservation_ID, BookCopy_ID)
VALUES
('R001', 'BC_0009'),
('R002', 'BC_0014'),
('R003', 'BC_0034'),
('R004', 'BC_0063'),
('R005', 'BC_0098'),
('R006', 'BC_0007')

CREATE TABLE BOOK_PUBLISHER (
ISBN nvarchar(50) FOREIGN KEY REFERENCES BOOK(ISBN),
Publisher_ID nvarchar(50) FOREIGN KEY REFERENCES PUBLISHER(Publisher_ID),
PRIMARY KEY (ISBN, Publisher_ID)
)

INSERT INTO BOOK_PUBLISHER
(ISBN, Publisher_ID)
VALUES
('ISBN_0001', 'P001'),
('ISBN_0002', 'P001'),
('ISBN_0003', 'P001'),
('ISBN_0004', 'P001'),
('ISBN_0005', 'P001'),
('ISBN_0006', 'P001'),
('ISBN_0007', 'P001'),
('ISBN_0008', 'P001'),
('ISBN_0009', 'P002'),
('ISBN_0010', 'P002'),
('ISBN_0011', 'P002'),
('ISBN_0012', 'P002'),
('ISBN_0013', 'P002'),
('ISBN_0014', 'P002'),
('ISBN_0015', 'P003'),
('ISBN_0016', 'P003'),
('ISBN_0017', 'P003'),
('ISBN_0018', 'P003'),
('ISBN_0019', 'P004'),
('ISBN_0020', 'P002'),
('ISBN_0021', 'P002'),
('ISBN_0022', 'P002'),
('ISBN_0023', 'P002'),
('ISBN_0024', 'P002'),
('ISBN_0025', 'P001'),
('ISBN_0026', 'P001'),
('ISBN_0027', 'P001'),
('ISBN_0028', 'P001'),
('ISBN_0029', 'P004'),
('ISBN_0030', 'P001'),
('ISBN_0031', 'P004'),
('ISBN_0032', 'P004'),
('ISBN_0033', 'P004'),
('ISBN_0034', 'P004'),
('ISBN_0035', 'P006'),
('ISBN_0036', 'P006'),
('ISBN_0037', 'P006'),
('ISBN_0038', 'P006'),
('ISBN_0039', 'P006'),
('ISBN_0040', 'P006'),
('ISBN_0041', 'P006'),
('ISBN_0042', 'P002'),
('ISBN_0043', 'P002'),
('ISBN_0044', 'P005'),
('ISBN_0045', 'P001'),
('ISBN_0046', 'P005'),
('ISBN_0047', 'P005'),
('ISBN_0048', 'P003'),
('ISBN_0049', 'P005'),
('ISBN_0050', 'P005')

CREATE TABLE BOOK_AUTHOR (
ISBN nvarchar(50) FOREIGN KEY REFERENCES BOOK(ISBN),
Author_ID nvarchar(50) FOREIGN KEY REFERENCES AUTHOR(Author_ID),
PRIMARY KEY (ISBN, Author_ID)
)

INSERT INTO BOOK_AUTHOR
(ISBN, Author_ID)
VALUES
('ISBN_0001', 'A001'),
('ISBN_0002', 'A001'),
('ISBN_0003', 'A001'),
('ISBN_0004', 'A001'),
('ISBN_0005', 'A001'),
('ISBN_0006', 'A001'),
('ISBN_0007', 'A001'),
('ISBN_0008', 'A001'),
('ISBN_0009', 'A002'),
('ISBN_0010', 'A002'),
('ISBN_0011', 'A002'),
('ISBN_0012', 'A002'),
('ISBN_0013', 'A002'),
('ISBN_0014', 'A002'),
('ISBN_0015', 'A003'),
('ISBN_0016', 'A003'),
('ISBN_0017', 'A003'),
('ISBN_0018', 'A003'),
('ISBN_0019', 'A004'),
('ISBN_0020', 'A005'),
('ISBN_0021', 'A005'),
('ISBN_0022', 'A005'),
('ISBN_0023', 'A005'),
('ISBN_0024', 'A005'),
('ISBN_0025', 'A006'),
('ISBN_0026', 'A006'),
('ISBN_0027', 'A006'),
('ISBN_0028', 'A007'),
('ISBN_0029', 'A008'),
('ISBN_0030', 'A009'),
('ISBN_0031', 'A010'),
('ISBN_0032', 'A011'),
('ISBN_0033', 'A012'),
('ISBN_0034', 'A013'),
('ISBN_0035', 'A014'),
('ISBN_0036', 'A015'),
('ISBN_0037', 'A016'),
('ISBN_0038', 'A017'),
('ISBN_0039', 'A018'),
('ISBN_0040', 'A019'),
('ISBN_0041', 'A020'),
('ISBN_0042', 'A021'),
('ISBN_0043', 'A022'),
('ISBN_0044', 'A023'),
('ISBN_0045', 'A024'),
('ISBN_0046', 'A025'),
('ISBN_0047', 'A025'),
('ISBN_0048', 'A026'),
('ISBN_0049', 'A027'),
('ISBN_0050', 'A028')


SELECT * FROM MEMBER
SELECT * FROM LIBRARIAN
SELECT * FROM BOOK
SELECT * FROM CATEGORY
SELECT * FROM AUTHOR
SELECT * FROM PUBLISHER
SELECT * FROM BOOK_COPY
SELECT * FROM BORROW
SELECT * FROM BORROW_BOOKCOPY
SELECT * FROM RESERVATION
SELECT * FROM RESERVATION_BOOKCOPY
SELECT * FROM BOOK_PUBLISHER
SELECT * FROM BOOK_AUTHOR


--Q1
SELECT MEM_FirstName, MEM_LastName, COUNT(*) FROM MEMBER
JOIN BORROW ON MEMBER.Member_ID = BORROW.Member_ID
JOIN BORROW_BOOKCOPY ON BORROW_BOOKCOPY.Borrow_ID = BORROW.Borrow_ID
WHERE ReturnDate IS NULL
GROUP BY MEM_FirstName, MEM_LastName
ORDER BY MEM_FirstName ASC


--Q2
SELECT MEM_FirstName, MEM_LastName, Title, BorrowDate FROM BORROW
JOIN MEMBER ON BORROW.Member_ID = MEMBER.Member_ID
JOIN BORROW_BOOKCOPY ON BORROW.Borrow_ID = BORROW_BOOKCOPY.Borrow_ID
JOIN BOOK_COPY ON BORROW_BOOKCOPY.BookCopy_ID = BOOK_COPY.BookCopy_ID
JOIN BOOK ON BOOK_COPY.ISBN = BOOK.ISBN
WHERE MEM_Status = 'Active' AND YEAR(BorrowDate) = 2023
ORDER BY BorrowDate ASC


--Q3
SELECT MEM_FirstName, MEM_LastName, MEM_Contact, COUNT(*) AS NumOfOverdue, SUM(FineAmount) AS TotalFineAmount FROM BORROW_BOOKCOPY
JOIN BORROW ON BORROW.Borrow_ID = BORROW_BOOKCOPY.Borrow_ID
JOIN MEMBER ON MEMBER.Member_ID = BORROW.Member_ID
WHERE OverDue IS NOT NULL AND OverDue > 0 AND PaymentStatus = 'Paid'
GROUP BY MEM_FirstName, MEM_LastName, MEM_Contact
HAVING COUNT(*) > 2


--Q4
WITH YellowTagBookBorrowCount AS(
SELECT TOP 1 Title, Description, Tag, COUNT(*) AS BorrowCount FROM BORROW_BOOKCOPY
JOIN BOOK_COPY ON BORROW_BOOKCOPY.BookCopy_ID = BOOK_COPY.BookCopy_ID
JOIN BOOK ON BOOK_COPY.ISBN = BOOK.ISBN
JOIN CATEGORY ON BOOK.Category_ID = CATEGORY.Category_ID
GROUP BY BOOK.Title, BOOK.Description, Tag
HAVING Tag = 'Yellow'
ORDER BY BorrowCount DESC
), 
GreenTagBookBorrowCount AS(
SELECT TOP 1 Title, Description, Tag, COUNT(*) AS BorrowCount FROM BORROW_BOOKCOPY
JOIN BOOK_COPY ON BORROW_BOOKCOPY.BookCopy_ID = BOOK_COPY.BookCopy_ID
JOIN BOOK ON BOOK_COPY.ISBN = BOOK.ISBN
JOIN CATEGORY ON BOOK.Category_ID = CATEGORY.Category_ID
GROUP BY BOOK.Title, BOOK.Description, Tag
HAVING Tag = 'Green'
ORDER BY BorrowCount DESC
), 
RedTagBookBorrowCount AS(
SELECT TOP 1 Title, Description, Tag, COUNT(*) AS BorrowCount FROM BORROW_BOOKCOPY
JOIN BOOK_COPY ON BORROW_BOOKCOPY.BookCopy_ID = BOOK_COPY.BookCopy_ID
JOIN BOOK ON BOOK_COPY.ISBN = BOOK.ISBN
JOIN CATEGORY ON BOOK.Category_ID = CATEGORY.Category_ID
GROUP BY BOOK.Title, BOOK.Description, Tag
HAVING Tag = 'Red'
ORDER BY BorrowCount DESC
)
SELECT * FROM YellowTagBookBorrowCount
UNION
SELECT * FROM GreenTagBookBorrowCount
UNION
SELECT * FROM RedTagBookBorrowCount
ORDER BY YellowTagBookBorrowCount.Tag DESC

---

WITH borrowcount AS(;
SELECT BOOK_COPY.ISBN,Tag,COUNT(*) AS BorrowCount
    FROM BORROW_BOOKCOPY
    JOIN BOOK_COPY ON BORROW_BOOKCOPY.BookCopy_ID = BOOK_COPY.BookCopy_ID
    JOIN BOOK ON BOOK_COPY.ISBN = BOOK.ISBN
    JOIN CATEGORY ON BOOK.Category_ID = CATEGORY.Category_ID
    GROUP BY BOOK_COPY.ISBN, CATEGORY.Tag
)
SELECT Title, Description, MAX(Tag) AS MostBorrowedTag FROM BOOK
JOIN BOOK_COPY ON BOOK_COPY.ISBN=BOOK.ISBN 
JOIN BORROW_BOOKCOPY ON BORROW_BOOKCOPY.BookCopy_ID=BOOK_COPY.BookCopy_ID 
JOIN CATEGORY ON BOOK.Category_ID=CATEGORY.Category_ID 
GROUP BY Title, Description, CATEGORY.Tag
ORDER BY CATEGORY.Tag DESC



--Q5
WITH MonthLoan2023 AS(
SELECT MONTH(BorrowDate)AS Month,
COUNT(*) AS MonthLoan FROM BORROW
JOIN BORROW_BOOKCOPY ON BORROW.Borrow_ID = BORROW_BOOKCOPY.Borrow_ID
WHERE YEAR(BorrowDate) = '2023'
GROUP BY Month(BorrowDate)
)
 
SELECT Month, MonthLoan, (MonthLoan * 100.0/(SELECT COUNT(*) AS TotalLoan FROM BORROW_BOOKCOPY
JOIN BORROW ON BORROW_BOOKCOPY.Borrow_ID=BORROW.Borrow_ID
WHERE YEAR(BorrowDate) = '2023')) AS PercentageOfTotalLoan2023
FROM MonthLoan2023


--Q6
SELECT YEAR(ReservationDate)AS Year, MONTH(ReservationDate)AS Month, COUNT(*) AS TotalReservationIn2023 FROM RESERVATION
GROUP BY YEAR(ReservationDate), MONTH(ReservationDate) 
HAVING YEAR(ReservationDate)='2023'
ORDER BY YEAR(ReservationDate), MONTH(ReservationDate)


--Q7
SELECT TOP 1 PUBLISHER.Publisher_ID, PU_Name, PU_Address, COUNT(*) AS NumOfYellowBook FROM BOOK_PUBLISHER
JOIN PUBLISHER ON BOOK_PUBLISHER.Publisher_ID = PUBLISHER.Publisher_ID
JOIN BOOK ON BOOK_PUBLISHER.ISBN = BOOK.ISBN
JOIN CATEGORY ON BOOK.Category_ID = CATEGORY.Category_ID
WHERE Tag = 'Yellow'
GROUP BY PUBLISHER.Publisher_ID, PU_Name, PU_Address
ORDER BY NumOfYellowBook ASC 


--Q8
SELECT AU_Name, Tag, COUNT(Tag) AS NumOfBooks FROM BOOK  
JOIN CATEGORY ON BOOK.CATEGORY_ID = CATEGORY.CATEGORY_ID   
JOIN BOOK_AUTHOR ON BOOK.ISBN=BOOK_AUTHOR.ISBN  
JOIN AUTHOR ON BOOK_AUTHOR.Author_ID=AUTHOR.Author_ID  
GROUP BY AU_Name, Tag


--Q9
SELECT MEM_FirstName, MEM_LastName, MEM_Contact, Genre,COUNT(*) AS NumofBorrowingGenreFantasy FROM MEMBER   
JOIN BORROW ON BORROW.Member_ID=MEMBER.Member_ID 
JOIN BORROW_BOOKCOPY ON BORROW.Borrow_ID=BORROW_BOOKCOPY.Borrow_ID 
JOIN BOOK_COPY ON BORROW_BOOKCOPY.BookCopy_ID=BOOK_COPY.BookCopy_ID 
JOIN BOOK ON BOOK_COPY.ISBN=BOOK.ISBN 
JOIN CATEGORY ON BOOK.Category_ID=CATEGORY.Category_ID 
GROUP BY MEM_FirstName, MEM_LastName, MEM_Contact, Genre 
HAVING Genre = 'Fantasy'
AND COUNT(*) >= 1


--Q10
SELECT PU_Name, PU_Address, COUNT(*)AS NumberofBookPublished FROM Publisher  
JOIN BOOK_PUBLISHER ON PUBLISHER.Publisher_ID=BOOK_PUBLISHER.Publisher_ID 
GROUP BY PU_Name, PU_Address 
HAVING COUNT(*)>4
