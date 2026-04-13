/**
 * @openapi
 * components:
 *   schemas:
 *     Wrestler:
 *       type: object
 *       required:
 *         - id
 *         - name
 *         - brand
 *         - isActive
 *         - createdAt
 *       properties:
 *         id:
 *           type: string
 *           example: wrestler_123
 *         name:
 *           type: string
 *           example: Roman Reigns
 *         brand:
 *           type: string
 *           example: SmackDown
 *         isActive:
 *           type: boolean
 *           example: true
 *         createdAt:
 *           type: string
 *           format: date-time
 *     Match:
 *       type: object
 *       required:
 *         - id
 *         - eventName
 *         - wrestlerIds
 *         - status
 *         - eventDate
 *         - createdAt
 *       properties:
 *         id:
 *           type: string
 *           example: match_123
 *         eventName:
 *           type: string
 *           example: WrestleMania Night 1
 *         wrestlerIds:
 *           type: array
 *           items:
 *             type: string
 *         winnerId:
 *           type: string
 *           nullable: true
 *         status:
 *           type: string
 *           enum: [scheduled, completed]
 *         eventDate:
 *           type: string
 *           format: date-time
 *         createdAt:
 *           type: string
 *           format: date-time
 *     Championship:
 *       type: object
 *       required:
 *         - id
 *         - title
 *         - brand
 *         - createdAt
 *       properties:
 *         id:
 *           type: string
 *           example: title_123
 *         title:
 *           type: string
 *           example: WWE Championship
 *         brand:
 *           type: string
 *           example: SmackDown
 *         currentChampionId:
 *           type: string
 *           nullable: true
 *         createdAt:
 *           type: string
 *           format: date-time
 *     Error:
 *       type: object
 *       required:
 *         - message
 *       properties:
 *         message:
 *           type: string
 *           example: Resource not found
 */
export {};
