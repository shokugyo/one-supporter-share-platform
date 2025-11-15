/// Module: supporter_share
/// サポーター共有プラットフォームのスマートコントラクト
/// ユーザーがサポーターを登録、共有、報酬を管理できる
module supporter_share::supporter_share {
    use sui::object::{Self, UID};
    use sui::transfer;
    use sui::tx_context::{Self, TxContext};
    use sui::coin::{Self, Coin};
    use sui::sui::SUI;
    use sui::balance::{Self, Balance};
    use sui::table::{Self, Table};
    use std::string::String;

    // エラーコード
    const ENotAuthorized: u64 = 1;
    const EInsufficientBalance: u64 = 2;
    const ESupporterNotFound: u64 = 3;
    const EInvalidAmount: u64 = 4;

    /// サポーター情報を管理する構造体
    public struct Supporter has key, store {
        id: UID,
        name: String,
        owner: address,
        total_support: u64,
        supporter_count: u64,
    }

    /// サポートプラットフォーム全体を管理する構造体
    public struct SupporterPlatform has key {
        id: UID,
        supporters: Table<address, bool>,
        total_supporters: u64,
        platform_balance: Balance<SUI>,
        admin: address,
    }

    /// サポート記録
    public struct SupportRecord has key, store {
        id: UID,
        supporter_address: address,
        supporter_name: String,
        amount: u64,
        supporter: address,
        timestamp: u64,
    }

    // ========== 初期化関数 ==========

    /// プラットフォームの初期化
    fun init(ctx: &mut TxContext) {
        let platform = SupporterPlatform {
            id: object::new(ctx),
            supporters: table::new(ctx),
            total_supporters: 0,
            platform_balance: balance::zero(),
            admin: tx_context::sender(ctx),
        };
        transfer::share_object(platform);
    }

    // ========== サポーター管理関数 ==========

    /// 新しいサポーターを登録
    public entry fun create_supporter(
        name: String,
        ctx: &mut TxContext
    ) {
        let supporter = Supporter {
            id: object::new(ctx),
            name,
            owner: tx_context::sender(ctx),
            total_support: 0,
            supporter_count: 0,
        };
        transfer::transfer(supporter, tx_context::sender(ctx));
    }

    /// サポーターをプラットフォームに登録
    public entry fun register_to_platform(
        platform: &mut SupporterPlatform,
        ctx: &mut TxContext
    ) {
        let sender = tx_context::sender(ctx);
        if (!table::contains(&platform.supporters, sender)) {
            table::add(&mut platform.supporters, sender, true);
            platform.total_supporters = platform.total_supporters + 1;
        };
    }

    // ========== サポート機能 ==========

    /// サポーターに支援を送る
    public entry fun support_creator(
        supporter: &mut Supporter,
        platform: &mut SupporterPlatform,
        mut payment: Coin<SUI>,
        ctx: &mut TxContext
    ) {
        let amount = coin::value(&payment);
        assert!(amount > 0, EInvalidAmount);

        // プラットフォーム手数料(10%)を計算
        let platform_fee = amount / 10;

        // コインを分割
        let platform_coin = coin::split(&mut payment, platform_fee, ctx);

        // プラットフォーム手数料をバランスに追加
        let platform_balance = coin::into_balance(platform_coin);
        balance::join(&mut platform.platform_balance, platform_balance);

        // クリエイターへの支払い
        let creator_payment = payment;
        transfer::public_transfer(creator_payment, supporter.owner);

        // サポート記録を更新
        supporter.total_support = supporter.total_support + amount;
        supporter.supporter_count = supporter.supporter_count + 1;

        // サポート記録を作成
        let record = SupportRecord {
            id: object::new(ctx),
            supporter_address: supporter.owner,
            supporter_name: supporter.name,
            amount,
            supporter: tx_context::sender(ctx),
            timestamp: tx_context::epoch(ctx),
        };
        transfer::transfer(record, tx_context::sender(ctx));
    }

    // ========== 管理機能 ==========

    /// プラットフォーム管理者が手数料を引き出す
    public entry fun withdraw_platform_fees(
        platform: &mut SupporterPlatform,
        amount: u64,
        ctx: &mut TxContext
    ) {
        assert!(tx_context::sender(ctx) == platform.admin, ENotAuthorized);
        assert!(balance::value(&platform.platform_balance) >= amount, EInsufficientBalance);

        let withdrawn = coin::take(&mut platform.platform_balance, amount, ctx);
        transfer::public_transfer(withdrawn, platform.admin);
    }

    // ========== ゲッター関数 ==========

    /// サポーター情報を取得
    public fun get_supporter_info(supporter: &Supporter): (String, address, u64, u64) {
        (supporter.name, supporter.owner, supporter.total_support, supporter.supporter_count)
    }

    /// プラットフォーム情報を取得
    public fun get_platform_info(platform: &SupporterPlatform): (u64, u64, address) {
        (
            platform.total_supporters,
            balance::value(&platform.platform_balance),
            platform.admin
        )
    }

    /// サポート記録情報を取得
    public fun get_support_record(record: &SupportRecord): (address, String, u64, address, u64) {
        (
            record.supporter_address,
            record.supporter_name,
            record.amount,
            record.supporter,
            record.timestamp
        )
    }

    // ========== テスト用関数 ==========

    #[test_only]
    public fun init_for_testing(ctx: &mut TxContext) {
        init(ctx);
    }
}
