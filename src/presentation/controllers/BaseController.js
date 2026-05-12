export default class BaseController {
    success(res, data = null, message = 'Success', statusCode = 200) {
        return res.status(statusCode).json({
            success: true,
            data,
            message
        });
    }

    error(res, message = 'An error occurred', statusCode = 500) {
        return res.status(statusCode).json({
            success: false,
            message
        });
    }
}
