CREATE TABLE `roadmapSaves` (
	`progress` text NOT NULL,
	`readLater` text NOT NULL,
	`userId` text PRIMARY KEY NOT NULL,
	FOREIGN KEY (`userId`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE cascade
);
